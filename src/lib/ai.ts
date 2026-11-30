import "server-only";

// Ücretsiz otomatik kontrol ve haber takibi. Dış yapay zekâ servisi ve anahtar gerektirmez.
// - Yorumlar: kural tabanlı ön kontrol (küfür, link, kişisel bilgi, spam)
// - Haberler: Google Haberler RSS akışı

export function aiEnabled() {
  return true;
}

// ===== Yorum ön kontrolü =====
export type Moderation = { verdict: "uygun" | "incele" | "uygunsuz"; reason: string };

// Yaygın Türkçe küfür ve hakaret kökleri (kelime başında aranır)
const BAD = ["amk", "aq", "oç", "orospu", "piç", "sik", "yarra", "yarak", "göt", "kahpe", "pezeven", "ibne", "gavat", "şerefsiz", "aptal", "salak", "gerizekal", "mal ", "dangalak", "haysiyetsiz", "ahlaksız", "rezil"];
const SPAM = ["bonus", "bahis", "casino", "kazan", "takipçi", "kripto", "bitcoin", "kredi", "indirim kodu", "tıkla", "dm at", "whatsapp grubu"];

export async function moderateComment(input: { name: string; role: string; text: string }): Promise<Moderation> {
  const raw = `${input.name} ${input.role} ${input.text}`;
  const t = raw.toLocaleLowerCase("tr");
  const words = t.split(/[^\p{L}\p{N}]+/u);

  if (BAD.some((b) => (b.endsWith(" ") ? t.includes(b) : words.some((w) => w.startsWith(b)))))
    return { verdict: "uygunsuz", reason: "Hakaret veya küfür içeriyor olabilir." };
  if (/\b\d{11}\b/.test(raw)) return { verdict: "uygunsuz", reason: "TC kimlik numarası gibi bir sayı içeriyor." };
  if (/(\+?90|0)?\s?5\d{2}[\s.-]?\d{3}[\s.-]?\d{2}[\s.-]?\d{2}/.test(raw)) return { verdict: "uygunsuz", reason: "Telefon numarası içeriyor." };
  if (/\S+@\S+\.\S+/.test(raw)) return { verdict: "uygunsuz", reason: "E-posta adresi içeriyor." };
  if (/https?:\/\/|www\.|\.com\b|\.net\b/i.test(raw)) return { verdict: "incele", reason: "Bağlantı içeriyor; reklam olabilir." };
  if (SPAM.some((s) => t.includes(s))) return { verdict: "incele", reason: "Reklam veya spam kelimeleri içeriyor." };
  const letters = input.text.replace(/[^\p{L}]/gu, "");
  if (letters.length > 20 && letters === letters.toLocaleUpperCase("tr")) return { verdict: "incele", reason: "Tamamı büyük harfle yazılmış." };
  if (/(.)\1{5,}/u.test(input.text)) return { verdict: "incele", reason: "Tekrarlayan karakterler var; spam olabilir." };
  if (input.text.trim().split(/\s+/).length < 6) return { verdict: "incele", reason: "Çok kısa; gerçek bir deneyim anlatmıyor olabilir." };
  return { verdict: "uygun", reason: "Sorun bulunmadı." };
}

// ===== Haber takibi (Google Haberler RSS) =====
export type NewsItem = { title: string; summary: string; url: string; source: string; date: string };

function decode(s: string) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
}
const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]).trim() : "";
};
const stripHtml = (s: string) => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

export async function scanNews(person: string, knownUrls: string[]): Promise<NewsItem[]> {
  const q = encodeURIComponent(`"${person}"`);
  const res = await fetch(`https://news.google.com/rss/search?q=${q}&hl=tr&gl=TR&ceid=TR:tr`, {
    headers: { "user-agent": "Mozilla/5.0 (compatible; MuzeyyenMerveNews/1.0)" },
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Google Haberler yanıt vermedi (${res.status})`);
  const xml = await res.text();
  const known = new Set(knownUrls.map(normalize));
  const knownTitles = new Set<string>();
  const out: NewsItem[] = [];
  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const it = m[1];
    const source = tag(it, "source");
    let title = tag(it, "title");
    if (source && title.endsWith(` - ${source}`)) title = title.slice(0, -(source.length + 3));
    const url = tag(it, "link");
    const pub = tag(it, "pubDate");
    const date = pub ? new Date(pub).toISOString().slice(0, 10) : "";
    const summary = stripHtml(tag(it, "description")).replace(title, "").replace(source, "").trim();
    const key = title.toLocaleLowerCase("tr");
    if (!url || known.has(normalize(url)) || knownTitles.has(key)) continue;
    knownTitles.add(key);
    out.push({ title, summary, url, source, date });
    if (out.length >= 15) break;
  }
  return out;
}

export function normalize(url: string) {
  try {
    const u = new URL(url);
    u.hash = "";
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "igsh", "evlk", "oc"].forEach((k) => u.searchParams.delete(k));
    return u.toString().replace(/\/$/, "").toLowerCase();
  } catch {
    return url.toLowerCase();
  }
}
