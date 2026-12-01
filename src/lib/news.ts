import "server-only";
import { normalize, scanNews } from "./ai";
import { mergeSettings } from "./defaults";
import { notifyAdmins } from "./push";
import { fetchLinkPreview, storeRemoteImage } from "./social";
import { adminClient } from "./supabase/admin";
import type { Settings } from "./types";

// Google Haberler'den yeni haberleri bulur, "Onay bekliyor" kuyruğuna ekler. Eklenen sayıyı döndürür.
export async function runNewsScan(): Promise<{ added: number; error?: string }> {
  const db = adminClient();
  const [{ data: press }, { data: sugg }, { data: st }] = await Promise.all([
    db.from("about_items").select("url, title"),
    db.from("news_suggestions").select("url, title"),
    db.from("settings").select("data").eq("id", 1).maybeSingle(),
  ]);
  const settings = mergeSettings((st?.data as Partial<Settings>) ?? null);
  const known = [
    ...(press ?? []).map((p) => p.url as string).filter(Boolean),
    ...(sugg ?? []).map((s) => s.url as string),
    ...settings.projects.map((p) => p.url).filter(Boolean),
  ];

  const items = await scanNews(settings.name, known);
  const seen = new Set(known.map(normalize));
  const norm = (t: string) => t.toLocaleLowerCase("tr").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const seenTitles = new Set((sugg ?? []).map((s) => norm(String(s.title))));
  const pressText = (press ?? []).map((p) => norm(String(p.title))).join("\n");
  let added = 0;
  for (const item of items) {
    const key = normalize(item.url);
    const tkey = norm(item.title);
    if (seen.has(key) || seenTitles.has(tkey) || pressText.includes(tkey.slice(0, 40))) continue;
    seen.add(key);
    seenTitles.add(tkey);
    const preview = await fetchLinkPreview(item.url).catch(() => null);
    const image = preview?.image ? await storeRemoteImage(db, preview.image, "haberler") : null;
    const { error } = await db.from("news_suggestions").insert({
      title: item.title.slice(0, 200),
      summary: item.summary.slice(0, 600),
      url: item.url,
      source: item.source.slice(0, 80) || null,
      image_url: image,
      published_on: /^\d{4}-\d{2}-\d{2}$/.test(item.date) ? item.date : null,
    });
    if (!error) added++;
  }
  if (added) {
    await notifyAdmins({ title: "Yeni haber önerisi", body: `${added} yeni haber onayını bekliyor.`, url: "/panel/haberler" }).catch(() => 0);
  }
  return { added };
}
