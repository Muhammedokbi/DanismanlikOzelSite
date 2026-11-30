import "server-only";
import { adminClient } from "./supabase/admin";
import { storeRemoteImage } from "./social";

// Instagram API (Instagram ile giriş). Hesap İşletme veya İçerik Üretici olmalı.
// Uzun ömürlü erişim anahtarı 60 gün geçerlidir; burada 20 günde bir yenilenir.
const GRAPH = "https://graph.instagram.com";

type IgState = { token: string; username?: string; refreshed_at?: string; last_sync?: string; last_error?: string };

async function getState(): Promise<IgState | null> {
  const { data } = await adminClient().from("integrations").select("data").eq("name", "instagram").maybeSingle();
  return (data?.data as IgState) ?? null;
}

async function setState(state: IgState) {
  await adminClient().from("integrations").upsert({ name: "instagram", data: state, updated_at: new Date().toISOString() });
}

export async function getInstagramStatus() {
  const s = await getState();
  if (!s?.token) return null;
  return { username: s.username ?? null, lastSync: s.last_sync ?? null, lastError: s.last_error ?? null };
}

export async function saveInstagramToken(token: string): Promise<string> {
  const res = await fetch(`${GRAPH}/me?fields=user_id,username&access_token=${encodeURIComponent(token)}`, { cache: "no-store" });
  const json = await res.json();
  if (!res.ok || !json.username) throw new Error("Anahtar geçersiz. Instagram hesabının İşletme/İçerik Üretici olduğundan emin olun.");
  await setState({ token, username: json.username, refreshed_at: new Date().toISOString() });
  return json.username as string;
}

export async function disconnectInstagram() {
  await adminClient().from("integrations").delete().eq("name", "instagram");
}

async function refreshIfNeeded(s: IgState): Promise<IgState> {
  const age = s.refreshed_at ? Date.now() - Date.parse(s.refreshed_at) : Infinity;
  if (age < 20 * 24 * 3600 * 1000) return s;
  const res = await fetch(`${GRAPH}/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(s.token)}`, { cache: "no-store" });
  const json = await res.json();
  if (!res.ok || !json.access_token) return s;
  const next = { ...s, token: json.access_token as string, refreshed_at: new Date().toISOString() };
  await setState(next);
  return next;
}

type Media = { id: string; caption?: string; media_type: string; media_url?: string; thumbnail_url?: string; permalink: string; timestamp: string };

// Yeni gönderileri "Gelenler" kutusuna ekler. Eklenen gönderi sayısını döndürür.
export async function syncInstagram(): Promise<number> {
  let s = await getState();
  if (!s?.token) throw new Error("Instagram bağlı değil.");
  s = await refreshIfNeeded(s);
  const db = adminClient();
  const res = await fetch(
    `${GRAPH}/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=25&access_token=${encodeURIComponent(s.token)}`,
    { cache: "no-store" },
  );
  const json = await res.json();
  if (!res.ok) {
    const msg = json?.error?.message ?? "Instagram yanıt vermedi.";
    await setState({ ...s, last_error: msg });
    throw new Error(`Instagram: ${msg}`);
  }
  const items: Media[] = json.data ?? [];
  const { data: existing } = await db.from("social_posts").select("external_id").eq("source", "instagram").in("external_id", items.map((i) => i.id));
  const known = new Set((existing ?? []).map((e) => e.external_id));
  let added = 0;
  for (const m of items) {
    if (known.has(m.id)) continue;
    const src = m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url;
    const image = src ? await storeRemoteImage(db, src, "instagram") : null;
    const { error } = await db.from("social_posts").insert({
      source: "instagram",
      external_id: m.id,
      url: m.permalink,
      caption: m.caption ?? null,
      image_url: image,
      posted_at: m.timestamp,
      status: "new",
    });
    if (!error) added++;
  }
  await setState({ ...s, last_sync: new Date().toISOString(), last_error: undefined });
  return added;
}

// Son kontrol 3 saatten eskiyse çeker (panel açılınca arka planda çağrılır).
export async function syncInstagramIfStale() {
  const s = await getState();
  if (!s?.token) return;
  if (s.last_sync && Date.now() - Date.parse(s.last_sync) < 3 * 3600 * 1000) return;
  await syncInstagram().catch(() => {});
}
