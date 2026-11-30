// Eski muzeyyenmerve.com (PHP) içeriğini yeni Supabase veritabanına taşır.
// Bir kez çalıştırılır:  node scripts/migrate-old-site.mjs
// Tekrar çalıştırmak güvenlidir: aynı adresli (slug) kayıtları günceller.
import { createClient } from "@supabase/supabase-js";

process.loadEnvFile(".env.local");
const OLD = "https://muzeyyenmerve.com";
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });

const decode = (s) =>
  s.replace(/&#0?39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
const strip = (s) => decode(s.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
const html = async (path) => {
  const r = await fetch(OLD + path);
  if (!r.ok) throw new Error(`${path}: ${r.status}`);
  return r.text();
};

const uploaded = new Map();
async function copyImage(url, folder) {
  if (!url) return null;
  if (uploaded.has(url)) return uploaded.get(url);
  const r = await fetch(url);
  if (!r.ok) { console.warn("  görsel alınamadı:", url); return null; }
  const type = r.headers.get("content-type") || "image/jpeg";
  const name = url.split("/").pop().toLowerCase();
  const path = `${folder}/${name}`;
  const { error } = await db.storage.from("media").upload(path, await r.arrayBuffer(), { contentType: type, upsert: true, cacheControl: "31536000" });
  if (error) { console.warn("  yüklenemedi:", path, error.message); return null; }
  const pub = db.storage.from("media").getPublicUrl(path).data.publicUrl;
  uploaded.set(url, pub);
  return pub;
}

const MONTHS = { ocak: 1, şubat: 2, mart: 3, nisan: 4, mayıs: 5, haziran: 6, temmuz: 7, ağustos: 8, eylül: 9, ekim: 10, kasım: 11, aralık: 12 };
function trDate(s) {
  const m = s.trim().match(/(\d{1,2})\s+(\S+)\s+(\d{4})/);
  if (!m) return null;
  const mo = MONTHS[m[2].toLocaleLowerCase("tr")];
  return `${m[3]}-${String(mo).padStart(2, "0")}-${m[1].padStart(2, "0")}`;
}

// ---- Blog yazıları ----
const POSTS = [
  { old: "aeromind-iha-takimi", slug: "aeromind-iha-takimi", ach: { category: "TEKNOFEST" } },
  { old: "genctek-zirvesi-odulu", slug: "genctek-zirvesi-odulu" },
  { old: "tubitak-2204c-final-2026", slug: "tubitak-2204c-final-2026", ach: { category: "TÜBİTAK" } },
  { old: "https-www-instagram-com-p-duqamiujht9", slug: "egitime-deger-katan-basariya-anlamli-odul" },
  { old: "yilin-ogretmeni-2025", slug: "yilin-ogretmeni-2025" },
  { old: "youthwork-forum-antalya", slug: "youthwork-forum-antalya" },
];

async function migratePosts() {
  for (const p of POSTS) {
    const h = await html(`/blog/yazi.php?slug=${encodeURIComponent(p.old)}`);
    const title = strip(h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]);
    const date = trDate(strip(h.match(/fa-calendar"><\/i>([^<]+)/)[1]));
    const img = h.match(/post-hero-img[\s\S]*?<img src="([^"]+)"/)?.[1];
    const content = h.match(/post-content[^>]*>([\s\S]*?)<div class="badge-row/)?.[1] ?? "";
    const paras = [...content.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => strip(m[1])).filter(Boolean);
    const image_url = await copyImage(img, "posts");
    const row = { slug: p.slug, title, excerpt: paras[0] ?? null, body: paras.join("\n\n"), image_url, published_on: date, published: true };
    const { error } = await db.from("posts").upsert(row, { onConflict: "slug" });
    console.log(error ? `✗ yazı ${title}: ${error.message}` : `✓ yazı: ${title}`);
    if (p.ach) {
      const a = { slug: p.slug, title, category: p.ach.category, summary: paras[0] ?? null, body: paras.slice(1).join("\n\n") || null, image_url, happened_on: date, source: "manual", published: true, featured: false };
      const { error: e2 } = await db.from("achievements").upsert(a, { onConflict: "slug" });
      console.log(e2 ? `✗ başarı ${title}: ${e2.message}` : `✓ başarı: ${title}`);
    }
  }
  // Fotoğrafsız eski başarı
  const { error } = await db.from("achievements").upsert(
    { slug: "polestar-kutup-arastirmalari-turkiye-ikinciligi", title: "Kutup Araştırmaları Türkiye İkinciliği", category: "TÜBİTAK", summary: "Danışmanlığını yaptığım Polestar Takımı, TÜBİTAK 2204-C Kutup Araştırmaları yarışmasında Türkiye ikincisi oldu.", happened_on: "2024-07-12", source_url: "https://zonguldak.meb.gov.tr/www/kutup-arastirmalarinda-turkiye-ikincisi-polestar-takimi-gururlandirdi/icerik/3768", source: "manual", published: true },
    { onConflict: "slug" },
  );
  console.log(error ? `✗ Polestar: ${error.message}` : "✓ başarı: Polestar");
}

// ---- Hakkımda: tanıtım yazısı ve zaman tüneli ----
async function migrateAbout() {
  const h = await html("/hakkimda.php");
  const bio = h.match(/class="bio-text[^"]*">([\s\S]*?)<\/div>/)?.[1] ?? "";
  const paras = [...bio.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => strip(m[1]));
  const cards = [...h.matchAll(/timeline-card-date">([\s\S]*?)<\/span>\s*<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)].map((m) => ({ date: strip(m[1]), title: strip(m[2]), detail: strip(m[3]) }));

  await db.from("about_items").delete().in("kind", ["timeline", "award", "press"]);
  const items = [];
  cards.forEach((c, i) => {
    const year = c.date.match(/\d{4}/)?.[0] ?? null;
    const place = c.date.replace(/\d{4}\s*·?\s*/, "").trim();
    items.push({ kind: "timeline", year, title: c.title, detail: [c.detail, place && place !== "Devam Ediyor" ? place : null].filter(Boolean).join(" · "), sort: i });
  });
  const awards = [
    ["2026", "GençTek Zirvesi Ödülü", "Ankara'daki GençTek Zirvesi'nde Bakan Yusuf Tekin'den plaket."],
    ["2025", "2025 Yılın Öğretmeni", "Zonguldak ilini temsilen, Millî Eğitim Bakanlığı."],
    ["2024", "Kutup Araştırmaları Türkiye İkinciliği", "Polestar Takımı, TÜBİTAK 2204-C."],
    ["2023", "Intel SFI Silver Ambassador", "Teknoloji liderliği ve yapay zekâ entegrasyonu."],
    ["2021", "Erasmus+ KA226 Temsilciliği", "İspanya / Gijon."],
  ];
  awards.forEach(([year, title, detail], i) => items.push({ kind: "award", year, title, detail, sort: i }));
  const press = [
    ["2026", "Anadolu Ajansı: Dijital odaklı çalışmalarıyla öğrencileri teknoloji çağına hazırlıyor", "https://www.aa.com.tr/tr/insana-dair/dijital-odakli-calismalariyla-ogrencileri-teknoloji-cagina-hazirliyor/3827752"],
    ["2026", "Habertürk: Dijital odaklı çalışmalarıyla öğrencileri teknoloji çağına hazırlıyor", "https://www.haberturk.com/zonguldak-haberleri/40529436-dijital-odakli-calismalariyla-ogrencileri-teknoloji-cagina-hazirliyor"],
    ["2026", "Haberler.com: Eğitimde fark yaratan öğretmen", "https://www.haberler.com/guncel/egitimde-fark-yaratan-ogretmen-muzeyyen-merve-bakangoz-19560083-haberi/"],
    ["2025", "Elmas TV: Yılın Öğretmenine tebrik ziyaretleri sürüyor", "https://www.elmas67.com/yilin-ogretmenine-tebrik-ziyaretleri-suruyor"],
    ["2024", "MEB Zonguldak: Kutup Araştırmalarında Türkiye İkincisi Polestar Takımı", "https://zonguldak.meb.gov.tr/www/kutup-arastirmalarinda-turkiye-ikincisi-polestar-takimi-gururlandirdi/icerik/3768"],
  ];
  press.forEach(([year, title, url], i) => items.push({ kind: "press", year, title, url, sort: i }));
  const { error } = await db.from("about_items").insert(items);
  console.log(error ? `✗ hakkımda: ${error.message}` : `✓ hakkımda: ${cards.length} zaman tüneli, ${awards.length} ödül, ${press.length} basın`);
  return paras;
}

async function migrateSettings(aboutParas) {
  const portrait = await copyImage(`${OLD}/assets/images/portre.png`, "site");
  const { data } = await db.from("settings").select("data").eq("id", 1).maybeSingle();
  const cur = data?.data ?? {};
  const next = { ...cur, portrait: cur.portrait || portrait };
  if (aboutParas.length && !cur.about) next.about = { title: "Merhaba, ben Merve.", text: aboutParas.join("\n\n") };
  const { error } = await db.from("settings").upsert({ id: 1, data: next });
  console.log(error ? `✗ ayarlar: ${error.message}` : "✓ portre ve tanıtım yazısı");
}

async function migrateGallery() {
  const h = await html("/galeri.php");
  const urls = [...new Set([...h.matchAll(/src="([^"]+\/uploads\/gallery\/[^"]+)"/g)].map((m) => m[1]))];
  for (const u of urls) await copyImage(u, "galeri");
  console.log(`✓ galeri: ${urls.length} fotoğraf depoya kopyalandı (panelde kullanılabilir)`);
}

await migratePosts();
const paras = await migrateAbout();
await migrateSettings(paras);
await migrateGallery();
console.log("Bitti.");
