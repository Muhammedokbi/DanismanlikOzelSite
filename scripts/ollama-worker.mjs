// Yerel yapay zekâ görevi (Ollama). Bu bilgisayarda çalışır, internete port açmaz.
// - Onay bekleyen veli yorumlarını daha akıllıca kontrol eder
// - Onay bekleyen haber önerilerinin konuyla ilgili olup olmadığına bakar, kısa özet yazar
// Ollama kapalıysa sessizce çıkar; site her durumda normal çalışır.
// Elle çalıştırma:  node scripts/ollama-worker.mjs
import { createClient } from "@supabase/supabase-js";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.loadEnvFile(path.join(ROOT, ".env.local"));

const OLLAMA = process.env.OLLAMA_URL ?? "http://127.0.0.1:11434";
const MODEL = process.env.OLLAMA_MODEL ?? "qwen2.5:7b";
const PERSON = "Müzeyyen Merve Bakangöz";
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });

const log = (...a) => console.log(new Date().toLocaleString("tr-TR"), ...a);

async function ollamaReady() {
  try {
    const r = await fetch(`${OLLAMA}/api/tags`, { signal: AbortSignal.timeout(3000) });
    if (!r.ok) return false;
    const { models } = await r.json();
    return (models ?? []).some((m) => m.name === MODEL || m.name.startsWith(MODEL));
  } catch {
    return false;
  }
}

async function ask(system, user, schema) {
  const r = await fetch(`${OLLAMA}/api/chat`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      model: MODEL,
      stream: false,
      format: schema,
      options: { temperature: 0.1, num_ctx: 4096 },
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
    signal: AbortSignal.timeout(180000),
  });
  if (!r.ok) throw new Error(`Ollama ${r.status}`);
  const j = await r.json();
  return JSON.parse(j.message.content);
}

// Hangi kayıtlara bakıldığını hatırla (tekrar tekrar işlemesin)
async function loadState() {
  const { data } = await db.from("integrations").select("data").eq("name", "ollama").maybeSingle();
  return { comments: [], news: [], ...(data?.data ?? {}) };
}
async function saveState(state) {
  state.comments = state.comments.slice(-500);
  state.news = state.news.slice(-500);
  state.last_run = new Date().toISOString();
  await db.from("integrations").upsert({ name: "ollama", data: state, updated_at: new Date().toISOString() });
}

async function checkComments(state) {
  const { data } = await db.from("comments").select("id, name, role, text, ai_verdict, ai_reason").eq("status", "pending");
  const todo = (data ?? []).filter((c) => !state.comments.includes(c.id));
  for (const c of todo) {
    const res = await ask(
      "Bir eğitimci ve mentörün web sitesine veliler ve öğrenciler yorum yazıyor. Yorumu ön kontrol et; son kararı site sahibi verir.\n" +
        "uygun: saygılı, gerçek bir deneyim anlatıyor.\n" +
        "incele: belirsiz, abartılı ya da sahte görünüyor, başkasını eleştiriyor, ya da emin değilsin.\n" +
        "uygunsuz: hakaret, küfür, reklam/spam, telefon, adres, TC no gibi kişisel bilgi, çocuğun tam adı ve okulu.\n" +
        "Gerekçeyi Türkçe, tek kısa cümleyle yaz.",
      `Ad: ${c.name}\nKim: ${c.role ?? "-"}\nYorum: """${c.text}"""`,
      { type: "object", properties: { verdict: { type: "string", enum: ["uygun", "incele", "uygunsuz"] }, reason: { type: "string" } }, required: ["verdict", "reason"] },
    );
    // Kural kontrolü daha sert bir sonuç verdiyse onu koru (ör. telefon numarası)
    const rank = { uygun: 0, incele: 1, uygunsuz: 2 };
    const keepRule = c.ai_verdict && rank[c.ai_verdict] > rank[res.verdict];
    const verdict = keepRule ? c.ai_verdict : res.verdict;
    const reason = keepRule ? `${c.ai_reason} Yapay zekâ: ${res.reason}` : `Yapay zekâ: ${res.reason}`;
    await db.from("comments").update({ ai_verdict: verdict, ai_reason: String(reason).slice(0, 400) }).eq("id", c.id);
    state.comments.push(c.id);
    log("yorum", c.name, "→", verdict);
  }
  return todo.length;
}

async function checkNews(state) {
  const { data } = await db.from("news_suggestions").select("id, title, summary, source, url").eq("status", "pending");
  const todo = (data ?? []).filter((n) => !state.news.includes(n.id));
  for (const n of todo) {
    const res = await ask(
      `Sen bir haber editörüsün. Bu haber "${PERSON}" (Karadeniz Ereğli BİLSEM öğretmeni, 2025 Yılın Öğretmeni, mentör) ya da onun öğrencileri ve projeleri hakkında mı? ` +
        "Aynı isimdeki başka kişiler veya ilgisiz haberler ilgisizdir. İlgiliyse, verilen bilgilerin dışına çıkmadan 1-2 cümlelik tarafsız Türkçe özet yaz. Bilgi uydurma.",
      `Başlık: ${n.title}\nKaynak: ${n.source ?? "-"}\nMevcut özet: ${n.summary ?? "-"}`,
      { type: "object", properties: { relevant: { type: "boolean" }, summary: { type: "string" } }, required: ["relevant", "summary"] },
    );
    if (res.relevant) {
      if (res.summary && res.summary.length > 20) await db.from("news_suggestions").update({ summary: String(res.summary).slice(0, 600) }).eq("id", n.id);
    } else {
      // Sadece başlığa bakarak karar verdiği için arşive atmaz; uyarı notu ekler, karar Merve Hoca'da
      await db.from("news_suggestions").update({ summary: `Yapay zekâ notu: ilgisi belirsiz, kontrol et. ${n.summary ?? ""}`.slice(0, 600) }).eq("id", n.id);
    }
    state.news.push(n.id);
    log("haber", n.title.slice(0, 60), "→", res.relevant ? "ilgili" : "belirsiz");
  }
  return todo.length;
}

if (!(await ollamaReady())) {
  log(`Ollama çalışmıyor ya da ${MODEL} indirilmemiş; atlanıyor.`);
  process.exit(0);
}
const state = await loadState();
try {
  const c = await checkComments(state);
  const n = await checkNews(state);
  log(`Bitti: ${c} yorum, ${n} haber incelendi.`);
} finally {
  await saveState(state);
}
