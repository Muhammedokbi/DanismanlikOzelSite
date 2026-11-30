import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

const UA = "Mozilla/5.0 (compatible; MuzeyyenMerveLinkPreview/1.0; +https://muzeyyenmerve.com)";

function decode(s: string) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function meta(html: string, prop: string): string | null {
  const re = new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]*>`, "i");
  const tag = html.match(re)?.[0];
  const content = tag?.match(/content=["']([^"']*)["']/i)?.[1];
  return content ? decode(content).trim() : null;
}

// Herkese açık bir gönderinin başlık, açıklama ve kapak görselini okur (Open Graph).
export async function fetchLinkPreview(url: string): Promise<{ title: string | null; description: string | null; image: string | null } | null> {
  try {
    const res = await fetch(url, { headers: { "user-agent": UA, "accept-language": "tr,en;q=0.8" }, redirect: "follow", signal: AbortSignal.timeout(10000) });
    if (!res.ok) return null;
    const html = (await res.text()).slice(0, 500_000);
    const title = meta(html, "og:title") ?? html.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim() ?? null;
    const description = meta(html, "og:description") ?? meta(html, "description");
    const image = meta(html, "og:image");
    if (!title && !image) return null;
    return { title: title ? decode(title) : null, description, image };
  } catch {
    return null;
  }
}

// Dış bağlantıdaki görseli kendi depomuza kopyalar (Instagram/LinkedIn linkleri bir süre sonra geçersiz olur).
export async function storeRemoteImage(supabase: SupabaseClient, src: string, folder: string): Promise<string | null> {
  try {
    const u = new URL(src);
    if (u.protocol !== "https:") return null;
    const res = await fetch(u, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(15000) });
    if (!res.ok) return null;
    const type = res.headers.get("content-type") ?? "";
    if (!/^image\/(jpeg|png|webp|avif)/.test(type)) return null;
    const buf = await res.arrayBuffer();
    if (buf.byteLength > 8 * 1024 * 1024) return null;
    const ext = type.includes("png") ? "png" : type.includes("webp") ? "webp" : type.includes("avif") ? "avif" : "jpg";
    const path = `${folder}/${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from("media").upload(path, buf, { contentType: type, upsert: false, cacheControl: "31536000" });
    if (error) return null;
    return supabase.storage.from("media").getPublicUrl(path).data.publicUrl;
  } catch {
    return null;
  }
}
