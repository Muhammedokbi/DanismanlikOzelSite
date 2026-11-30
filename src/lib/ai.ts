import "server-only";
import Anthropic from "@anthropic-ai/sdk";

// Yapay zekâ yardımcıları (Claude API). ANTHROPIC_API_KEY yoksa sessizce devre dışı kalır;
// site ve panel normal çalışmaya devam eder, her şey elle onaylanır.
const MODEL = "claude-opus-5-5";
const BETAS = ["server-side-fallback-2026-07-01"];

export function aiEnabled() {
  return Boolean(process.env.ANTHROPIC_API_KEY);
}

function client() {
  return new Anthropic({ maxRetries: 2, timeout: 120_000 });
}

function textOf(content: Anthropic.Beta.Messages.BetaContentBlock[]) {
  return content
    .filter((b): b is Anthropic.Beta.Messages.BetaTextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");
}

// ===== Veli yorumu kontrolü =====
export type Moderation = { verdict: "uygun" | "incele" | "uygunsuz"; reason: string };

const MODERATION_SCHEMA = {
  type: "object",
  properties: {
    verdict: { type: "string", enum: ["uygun", "incele", "uygunsuz"] },
    reason: { type: "string" },
  },
  required: ["verdict", "reason"],
  additionalProperties: false,
};

export async function moderateComment(input: { name: string; role: string; text: string }): Promise<Moderation | null> {
  if (!aiEnabled()) return null;
  const res = await client().beta.messages.create({
    model: MODEL,
    max_tokens: 1024,
    betas: BETAS,
    fallbacks: "default",
    output_config: { effort: "low", format: { type: "json_schema", schema: MODERATION_SCHEMA } },
    system:
      "Bir eğitimci ve mentörün kişisel web sitesine velilerin ve öğrencilerin yazdığı yorumları ön kontrol ediyorsun. " +
      "Son kararı site sahibi verir; sen sadece öneri ve kısa gerekçe yazarsın.\n" +
      "uygun: saygılı, gerçek bir deneyim anlatan yorum.\n" +
      "incele: anlam belirsiz, aşırı övgü ya da sahte görünüyor, başka bir kişi veya kurumu eleştiriyor, ya da emin değilsin.\n" +
      "uygunsuz: hakaret, nefret, reklam veya spam, link yığını, telefon/adres/TC kimlik gibi kişisel bilgi, çocuğun tam adı ve okulu gibi teşhis edici bilgi.\n" +
      "Gerekçe Türkçe ve en fazla bir cümle olsun.",
    messages: [
      {
        role: "user",
        content: `Ad: ${input.name}\nKim: ${input.role || "belirtilmedi"}\nYorum:\n"""\n${input.text}\n"""`,
      },
    ],
  });
  if (res.stop_reason === "refusal") return { verdict: "incele", reason: "Yapay zekâ bu yorumu değerlendirmedi." };
  try {
    const parsed = JSON.parse(textOf(res.content)) as Moderation;
    return parsed;
  } catch {
    return null;
  }
}

// ===== Haber taraması =====
export type NewsItem = { title: string; summary: string; url: string; source: string; date: string };

const NEWS_SCHEMA = {
  type: "object",
  properties: {
    items: {
      type: "array",
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          summary: { type: "string" },
          url: { type: "string" },
          source: { type: "string" },
          date: { type: "string" },
        },
        required: ["title", "summary", "url", "source", "date"],
        additionalProperties: false,
      },
    },
  },
  required: ["items"],
  additionalProperties: false,
};

export async function scanNews(person: string, knownUrls: string[]): Promise<NewsItem[]> {
  if (!aiEnabled()) return [];
  const messages: Anthropic.Beta.Messages.BetaMessageParam[] = [
    {
      role: "user",
      content:
        `"${person}" hakkında internetteki yeni haberleri ve herkese açık paylaşımları bul: ` +
        "Türk haber siteleri, MEB ve okul siteleri, belediye ve dernek duyuruları, herkese açık LinkedIn ve Instagram gönderileri. " +
        "Kendisi Karadeniz Ereğli BİLSEM'de bilişim teknolojileri öğretmeni, 2025 Yılın Öğretmeni ve öğrencilere mentörlük yapıyor; aynı isimdeki başka kişileri karıştırma. " +
        "Sadece gerçekten bu kişiden veya öğrencilerinin projelerinden söz eden sayfaları al. " +
        "Aşağıdaki adresler zaten sitede, bunları tekrar verme:\n" +
        (knownUrls.length ? knownUrls.map((u) => `- ${u}`).join("\n") : "- (yok)") +
        "\n\nHer sonuç için: kısa Türkçe başlık, 1-2 cümlelik tarafsız Türkçe özet (sayfada yazanın dışına çıkma), tam URL, kaynak adı ve yayın tarihi (YYYY-AA-GG, bilinmiyorsa boş). " +
        "Yeni bir şey yoksa boş liste döndür. En fazla 8 sonuç.",
    },
  ];

  const ac = client();
  for (let turn = 0; turn < 4; turn++) {
    const res = await ac.beta.messages.create({
      model: MODEL,
      max_tokens: 16000,
      betas: BETAS,
      fallbacks: "default",
      output_config: { effort: "medium", format: { type: "json_schema", schema: NEWS_SCHEMA } },
      tools: [{ type: "web_search_20260209", name: "web_search", max_uses: 8, user_location: { type: "approximate", country: "TR" } }],
      messages,
    });
    if (res.stop_reason === "refusal") return [];
    if (res.stop_reason === "pause_turn") {
      // Sunucu taraflı arama uzun sürdü; aynı yanıtla devam ettir
      messages.push({ role: "assistant", content: res.content });
      continue;
    }
    try {
      const parsed = JSON.parse(textOf(res.content)) as { items: NewsItem[] };
      const known = new Set(knownUrls.map(normalize));
      return (parsed.items ?? []).filter((i) => /^https?:\/\//.test(i.url) && !known.has(normalize(i.url)));
    } catch {
      return [];
    }
  }
  return [];
}

export function normalize(url: string) {
  try {
    const u = new URL(url);
    u.hash = "";
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "igsh", "evlk"].forEach((k) => u.searchParams.delete(k));
    return u.toString().replace(/\/$/, "").toLowerCase();
  } catch {
    return url.toLowerCase();
  }
}
