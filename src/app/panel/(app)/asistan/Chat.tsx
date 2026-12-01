"use client";

import { useEffect, useRef, useState } from "react";
import { applyAssistantAction, getAssistantContext, type AssistantAction, type AssistantContext } from "./actions";

const OLLAMA = "http://127.0.0.1:11434";
const MODEL = "qwen2.5:7b";

type Msg = { role: "user" | "assistant"; content: string; actions?: { a: AssistantAction; state: "wait" | "done" | "skip" | "fail"; result?: string }[] };

const SCHEMA = {
  type: "object",
  properties: {
    reply: { type: "string" },
    actions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          type: { type: "string", enum: ["add_press", "remove_press", "add_project", "update_project", "hide_project", "show_project", "add_award", "set_text"] },
          url: { type: "string" },
          title: { type: "string" },
          year: { type: "string" },
          detail: { type: "string" },
          tagline: { type: "string" },
          text: { type: "string" },
          award: { type: "string" },
          tags: { type: "array", items: { type: "string" } },
          field: { type: "string", enum: ["tagline", "text", "award", "url", "title"] },
          value: { type: "string" },
          target: { type: "string", enum: ["hero.title", "hero.text", "hero.note", "role", "motto.line", "apply.title", "apply.text", "mentorship.text"] },
        },
        required: ["type"],
      },
    },
  },
  required: ["reply", "actions"],
};

function systemPrompt(ctx: AssistantContext) {
  return `Sen Müzeyyen Merve Bakangöz'ün kişisel web sitesinin yönetim panelindeki asistansın. Türkçe, kısa ve samimi yaz.
Kullanıcının isteğini aşağıdaki işlemlere çevir. İşlemler hemen yapılmaz; kullanıcı her birini onaylar.
- add_press: Basında listesine haber ekler. Kullanıcı link verdiyse sadece url yeterli; başlığı ve özeti sistem sayfadan kendisi okur. Başlık uydurma.
- remove_press: Basında listesinden haberi kaldırır (title: haberin başlığından bir parça).
- add_project: yeni proje (title zorunlu; tagline, text, url, award, tags isteğe bağlı). award başarı rozetidir, örn. "Türkiye 1.'si".
- update_project: projenin bir alanını değiştirir (title: mevcut proje adı, field, value).
- hide_project / show_project: projeyi sitede gizler ya da yeniden gösterir (title).
- add_award: Hakkımda'daki Ödüller listesine ekler (year, title, detail).
- set_text: sitedeki ana metinlerden birini değiştirir (target, value).
Kurallar: Bilmediğin bilgiyi uydurma; eksikse sor ve actions boş kalsın. Fotoğraf yükleyemezsin; fotoğraf için kullanıcıyı "Görünüm ve metinler" ekranına yönlendir. Sadece istenen işlemi öner.
Sitenin şu anki durumu:
${JSON.stringify(ctx)}`;
}

function describe(a: AssistantAction): string {
  switch (a.type) {
    case "add_press": return `Basında'ya haber ekle: ${a.title || a.url}`;
    case "remove_press": return `Basında'dan kaldır: "${a.title}"`;
    case "add_project": return `Yeni proje: ${a.title}${a.award ? ` (rozet: ${a.award})` : ""}`;
    case "update_project": return `"${a.title}" projesinin ${({ tagline: "kısa açıklaması", text: "ayrıntısı", award: "rozeti", url: "linki", title: "adı" } as const)[a.field]} → ${a.value}`;
    case "hide_project": return `Projeyi gizle: ${a.title}`;
    case "show_project": return `Projeyi yayına al: ${a.title}`;
    case "add_award": return `Ödül ekle: ${a.year} ${a.title}`;
    case "set_text": return `Metni değiştir (${a.target}): ${a.value}`;
  }
}

export function Chat() {
  const [status, setStatus] = useState<"checking" | "ready" | "offline">("checking");
  const [ctx, setCtx] = useState<AssistantContext | null>(null);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const r = await fetch(`${OLLAMA}/api/tags`, { signal: AbortSignal.timeout(3000) });
        const j = await r.json();
        const ok = (j.models ?? []).some((m: { name: string }) => m.name.startsWith(MODEL));
        if (alive) setStatus(ok ? "ready" : "offline");
      } catch {
        if (alive) setStatus("offline");
      }
      const c = await getAssistantContext();
      if (alive) setCtx(c);
    })();
    return () => { alive = false; };
  }, []);

  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, busy]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy || !ctx) return;
    setInput("");
    const next: Msg[] = [...msgs, { role: "user", content: text }];
    setMsgs(next);
    setBusy(true);
    try {
      const r = await fetch(`${OLLAMA}/api/chat`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          model: MODEL,
          stream: false,
          format: SCHEMA,
          options: { temperature: 0.2, num_ctx: 8192 },
          messages: [{ role: "system", content: systemPrompt(ctx) }, ...next.slice(-10).map((m) => ({ role: m.role, content: m.content }))],
        }),
      });
      const j = await r.json();
      const out = JSON.parse(j.message?.content ?? "{}") as { reply?: string; actions?: AssistantAction[] };
      const acts = out.actions ?? [];
      setMsgs([...next, { role: "assistant", content: acts.length ? (acts.length > 1 ? "Şunları yapayım mı?" : "Bunu yapayım mı?") : out.reply || "Tamam.", actions: (out.actions ?? []).map((a) => ({ a, state: "wait" as const })) }]);
    } catch {
      setMsgs([...next, { role: "assistant", content: "Yapay zekâya ulaşamadım. Ollama açık mı?" }]);
    } finally {
      setBusy(false);
    }
  }

  async function decide(mi: number, ai: number, ok: boolean) {
    const item = msgs[mi].actions![ai];
    const update = (patch: Partial<typeof item>) =>
      setMsgs((prev) => prev.map((m, i) => (i !== mi ? m : { ...m, actions: m.actions!.map((x, j) => (j === ai ? { ...x, ...patch } : x)) })));
    if (!ok) return update({ state: "skip" });
    update({ state: "done", result: "Uygulanıyor…" });
    const r = await applyAssistantAction(item.a);
    update({ state: r.ok ? "done" : "fail", result: r.message });
    if (r.ok) setCtx(await getAssistantContext());
  }

  if (status === "offline") {
    return (
      <div className="pn-card pn-empty-card">
        <h2>Asistan şu an çalışmıyor</h2>
        <p className="pn-muted">Asistan, ücretsiz olsun diye evdeki bilgisayarında çalışan yapay zekâyı (Ollama) kullanır. Paneli o bilgisayarda açtığında ve Ollama çalışırken kullanılabilir; telefondan çalışmaz.</p>
        <p className="pn-muted">Bilgisayardaysan: sağ alttaki saat yanında Ollama simgesi olduğundan emin ol ve sayfayı yenile.</p>
      </div>
    );
  }

  return (
    <div className="pn-chat">
      <div className="pn-chat-log" aria-live="polite">
        {msgs.length === 0 ? (
          <div className="pn-card">
            <p className="pn-hand">Ne yapalım?</p>
            <p className="pn-muted">Örnekler: &quot;Bu haberi basına ekle: https://…&quot; · &quot;FOCUS projesinin rozetini Türkiye 1.&apos;si yap&quot; · &quot;Quantum VR projesini tekrar göster&quot; · &quot;2026 yılına GençTek ödülünü ekle&quot;</p>
          </div>
        ) : null}
        {msgs.map((m, i) => (
          <div key={i} className={`pn-bubble ${m.role}`}>
            <p>{m.content}</p>
            {m.actions?.map((x, j) => (
              <div key={j} className={`pn-action s-${x.state}`}>
                <span>{describe(x.a)}</span>
                {x.state === "wait" ? (
                  <span className="pn-row">
                    <button className="pn-btn pn-btn-main pn-btn-sm" onClick={() => decide(i, j, true)}>Onayla</button>
                    <button className="pn-btn pn-btn-ghost pn-btn-sm" onClick={() => decide(i, j, false)}>Vazgeç</button>
                  </span>
                ) : (
                  <small>{x.state === "skip" ? "Vazgeçildi" : x.result}</small>
                )}
              </div>
            ))}
          </div>
        ))}
        {busy ? <div className="pn-bubble assistant"><p>Düşünüyorum…</p></div> : null}
        <div ref={end} />
      </div>
      <form className="pn-chat-input" onSubmit={send}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={status === "checking" ? "Bağlanıyor…" : "Asistana yaz…"} disabled={status !== "ready" || !ctx} aria-label="Mesaj" />
        <button className="pn-btn pn-btn-main" disabled={busy || !input.trim() || status !== "ready"}>Gönder</button>
      </form>
    </div>
  );
}
