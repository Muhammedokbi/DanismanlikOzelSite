"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/format";
import { mergeSettings } from "@/lib/defaults";
import { fetchLinkPreview, storeRemoteImage } from "@/lib/social";
import { syncInstagram, saveInstagramToken } from "@/lib/instagram";
import type { Settings } from "@/lib/types";

export type Result = { ok: boolean; message?: string };

const txt = (f: FormData, k: string, max = 5000) => String(f.get(k) ?? "").trim().slice(0, max);
const opt = (f: FormData, k: string, max = 5000) => txt(f, k, max) || null;
const bool = (f: FormData, k: string) => f.get(k) === "on" || f.get(k) === "true";
const date = (f: FormData, k: string) => (/^\d{4}-\d{2}-\d{2}$/.test(txt(f, k)) ? txt(f, k) : new Date().toISOString().slice(0, 10));

type Table = "achievements" | "programs" | "posts";

async function uniqueSlug(supabase: Awaited<ReturnType<typeof requireAdmin>>["supabase"], table: Table, base: string, id?: string) {
  let slug = slugify(base);
  for (let i = 2; i < 50; i++) {
    let q = supabase.from(table).select("id").eq("slug", slug);
    if (id) q = q.neq("id", id);
    const { data } = await q.maybeSingle();
    if (!data) return slug;
    slug = `${slugify(base)}-${i}`;
  }
  return `${slugify(base)}-${Date.now()}`;
}

// ===== Başarılar =====
export async function saveAchievement(_: Result, f: FormData): Promise<Result> {
  const { supabase } = await requireAdmin();
  const id = txt(f, "id") || undefined;
  const title = txt(f, "title", 200);
  if (!title) return { ok: false, message: "Başlık yazın." };
  const row = {
    title,
    student: opt(f, "student", 200),
    category: txt(f, "category", 60) || "Proje",
    summary: opt(f, "summary", 400),
    body: opt(f, "body", 20000),
    image_url: opt(f, "image_url", 600),
    happened_on: date(f, "happened_on"),
    source_url: opt(f, "source_url", 600),
    featured: bool(f, "featured"),
    published: bool(f, "published"),
    slug: await uniqueSlug(supabase, "achievements", txt(f, "slug") || title, id),
  };
  const { error } = id
    ? await supabase.from("achievements").update(row).eq("id", id)
    : await supabase.from("achievements").insert(row);
  if (error) return { ok: false, message: `Kaydedilemedi: ${error.message}` };
  updateTag("achievements");
  redirect(`/panel/basarilar?kaydedildi=1`);
}

export async function toggleAchievement(id: string, published: boolean) {
  const { supabase } = await requireAdmin();
  await supabase.from("achievements").update({ published }).eq("id", id);
  updateTag("achievements");
}

export async function deleteRow(table: Table | "about_items" | "applications", id: string, back: string) {
  const { supabase } = await requireAdmin();
  await supabase.from(table).delete().eq("id", id);
  updateTag(table === "about_items" ? "about" : table);
  redirect(back);
}

// ===== Programlar =====
export async function saveProgram(_: Result, f: FormData): Promise<Result> {
  const { supabase } = await requireAdmin();
  const id = txt(f, "id") || undefined;
  const title = txt(f, "title", 200);
  if (!title) return { ok: false, message: "Program adını yazın." };
  const row = {
    title,
    for_whom: opt(f, "for_whom", 400),
    how: opt(f, "how", 400),
    duration: opt(f, "duration", 200),
    summary: opt(f, "summary", 400),
    body: opt(f, "body", 20000),
    image_url: opt(f, "image_url", 600),
    sort: Number(txt(f, "sort")) || 0,
    published: bool(f, "published"),
    slug: await uniqueSlug(supabase, "programs", txt(f, "slug") || title, id),
  };
  const { error } = id ? await supabase.from("programs").update(row).eq("id", id) : await supabase.from("programs").insert(row);
  if (error) return { ok: false, message: `Kaydedilemedi: ${error.message}` };
  updateTag("programs");
  redirect(`/panel/programlar?kaydedildi=1`);
}

// ===== Blog =====
export async function savePost(_: Result, f: FormData): Promise<Result> {
  const { supabase } = await requireAdmin();
  const id = txt(f, "id") || undefined;
  const title = txt(f, "title", 200);
  if (!title) return { ok: false, message: "Başlık yazın." };
  const row = {
    title,
    excerpt: opt(f, "excerpt", 400),
    body: opt(f, "body", 50000),
    image_url: opt(f, "image_url", 600),
    published_on: date(f, "published_on"),
    published: bool(f, "published"),
    slug: await uniqueSlug(supabase, "posts", txt(f, "slug") || title, id),
  };
  const { error } = id ? await supabase.from("posts").update(row).eq("id", id) : await supabase.from("posts").insert(row);
  if (error) return { ok: false, message: `Kaydedilemedi: ${error.message}` };
  updateTag("posts");
  redirect(`/panel/blog?kaydedildi=1`);
}

// ===== Hakkımda =====
export async function saveAboutItem(_: Result, f: FormData): Promise<Result> {
  const { supabase } = await requireAdmin();
  const id = txt(f, "id") || undefined;
  const title = txt(f, "title", 300);
  if (!title) return { ok: false, message: "Başlık yazın." };
  const kind = txt(f, "kind");
  const row = {
    kind: ["timeline", "award", "press"].includes(kind) ? kind : "timeline",
    year: opt(f, "year", 40),
    title,
    detail: opt(f, "detail", 600),
    url: opt(f, "url", 600),
    sort: Number(txt(f, "sort")) || 0,
  };
  const { error } = id ? await supabase.from("about_items").update(row).eq("id", id) : await supabase.from("about_items").insert(row);
  if (error) return { ok: false, message: `Kaydedilemedi: ${error.message}` };
  updateTag("about");
  return { ok: true, message: "Kaydedildi" };
}

// ===== Başvurular =====
export async function setApplicationStatus(id: string, status: "new" | "contacted" | "done") {
  const { supabase } = await requireAdmin();
  await supabase.from("applications").update({ status }).eq("id", id);
  updateTag("applications");
}

// ===== Ayarlar =====
export async function saveSettings(_: Result, f: FormData): Promise<Result> {
  const { supabase } = await requireAdmin();
  let parsed: Partial<Settings>;
  try {
    parsed = JSON.parse(String(f.get("data") ?? "{}"));
  } catch {
    return { ok: false, message: "Ayarlar okunamadı." };
  }
  const data = mergeSettings(parsed);
  data.accent = data.theme.accent;
  if (!Object.values(data.theme).every((c) => /^#[0-9a-fA-F]{6}$/.test(c))) return { ok: false, message: "Renk kodları #RRGGBB biçiminde olmalı." };
  data.whatsapp = data.whatsapp.replace(/\D/g, "").replace(/^0/, "90");
  const { error } = await supabase.from("settings").upsert({ id: 1, data, updated_at: new Date().toISOString() });
  if (error) return { ok: false, message: `Kaydedilemedi: ${error.message}` };
  updateTag("settings");
  return { ok: true, message: "Kaydedildi. Site güncellendi." };
}

// ===== Sosyal medya =====
export async function importLinkedIn(_: Result, f: FormData): Promise<Result> {
  const { supabase } = await requireAdmin();
  const raw = txt(f, "url", 600);
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return { ok: false, message: "Geçerli bir bağlantı yapıştırın." };
  }
  if (!/(^|\.)linkedin\.com$/.test(url.hostname)) return { ok: false, message: "Bu bir LinkedIn bağlantısı değil." };
  url.search = "";
  const preview = await fetchLinkPreview(url.toString());
  if (!preview) return { ok: false, message: "LinkedIn gönderiyi göstermedi. Gönderinin herkese açık olduğundan emin olun." };
  const image = preview.image ? await storeRemoteImage(supabase, preview.image, "social") : null;
  const { error } = await supabase.from("social_posts").upsert(
    {
      source: "linkedin",
      external_id: url.pathname,
      url: url.toString(),
      caption: [preview.title, preview.description].filter(Boolean).join("\n\n"),
      image_url: image,
      posted_at: new Date().toISOString(),
      status: "new",
    },
    { onConflict: "source,external_id" },
  );
  if (error) return { ok: false, message: `Kaydedilemedi: ${error.message}` };
  return { ok: true, message: "Gönderi eklendi." };
}

export async function runInstagramSync(): Promise<Result> {
  await requireAdmin();
  try {
    const n = await syncInstagram();
    return { ok: true, message: n ? `${n} yeni gönderi geldi.` : "Yeni gönderi yok." };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "Instagram'a bağlanılamadı." };
  }
}

export async function connectInstagram(_: Result, f: FormData): Promise<Result> {
  await requireAdmin();
  const token = txt(f, "token", 1000);
  if (token.length < 50) return { ok: false, message: "Erişim anahtarını eksiksiz yapıştırın." };
  try {
    const name = await saveInstagramToken(token);
    const n = await syncInstagram();
    return { ok: true, message: `@${name} bağlandı. ${n} gönderi geldi.` };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "Bağlanamadı." };
  }
}

export async function setSocialStatus(id: string, status: "new" | "hidden") {
  const { supabase } = await requireAdmin();
  await supabase.from("social_posts").update({ status }).eq("id", id);
}

// Gelen gönderiyi projelere "başarı" rozetiyle ekler ve düzenleme ekranını açar
export async function promoteToAchievement(id: string) {
  const { supabase } = await requireAdmin();
  const { data: p } = await supabase.from("social_posts").select("*").eq("id", id).single();
  if (!p) return;
  if (p.status === "achievement") redirect("/panel/ayarlar?sekme=projeler");
  const lines = String(p.caption ?? "").split("\n").map((l: string) => l.trim()).filter(Boolean);
  const title = (lines[0] ?? "Yeni başarı").replace(/[#@]\S+/g, "").trim().slice(0, 120) || "Yeni başarı";
  const text = lines.slice(1).join("\n\n").replace(/(^|\s)#\S+/g, "").trim();
  const tags = Array.from(new Set((String(p.caption ?? "").match(/#([\p{L}\p{N}_]+)/gu) ?? []).map((t: string) => t.slice(1)))).slice(0, 5);
  const { data: row } = await supabase.from("settings").select("data").eq("id", 1).maybeSingle();
  const current = mergeSettings((row?.data as Partial<Settings>) ?? null);
  const project = { title, tagline: "", text, image: p.image_url ?? "", url: p.url, gallery: [], tags, award: "Yeni başarı" };
  const data = { ...current, projects: [project, ...current.projects] };
  const { error } = await supabase.from("settings").upsert({ id: 1, data, updated_at: new Date().toISOString() });
  if (error) return;
  await supabase.from("social_posts").update({ status: "achievement" }).eq("id", id);
  updateTag("settings");
  redirect("/panel/ayarlar?sekme=projeler&eklendi=1");
}

// ===== Bildirimler =====
export async function savePushSubscription(sub: string): Promise<Result> {
  await requireAdmin();
  try {
    const parsed = JSON.parse(sub);
    if (!parsed?.endpoint) throw new Error("abonelik yok");
    const { addSubscription, notifyAdmins } = await import("@/lib/push");
    await addSubscription(parsed);
    const sent = await notifyAdmins({ title: "Bildirimler açık", body: "Yeni başvuru gelince buraya haber vereceğim.", url: "/panel/basvurular" });
    return { ok: true, message: sent ? "Bildirimler açık. Deneme bildirimi gönderildi." : "Kaydedildi ama deneme bildirimi gönderilemedi." };
  } catch {
    return { ok: false, message: "Bildirim kaydı yapılamadı." };
  }
}

// ===== Yorumlar =====
export async function setCommentStatus(id: string, status: "approved" | "rejected" | "pending") {
  const { supabase } = await requireAdmin();
  await supabase.from("comments").update({ status }).eq("id", id);
  updateTag("comments");
}

export async function deleteComment(id: string) {
  const { supabase } = await requireAdmin();
  await supabase.from("comments").delete().eq("id", id);
  updateTag("comments");
}

// ===== Haber önerileri (Google Haberler) =====
export async function runNewsScanNow(): Promise<Result> {
  await requireAdmin();
  const { runNewsScan } = await import("@/lib/news");
  try {
    const r = await runNewsScan();
    if (r.error) return { ok: false, message: r.error };
    return { ok: true, message: r.added ? `${r.added} yeni haber bulundu.` : "Yeni haber bulunamadı." };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? `Tarama yapılamadı: ${e.message}` : "Tarama yapılamadı." };
  }
}

export async function rejectNews(id: string) {
  const { supabase } = await requireAdmin();
  await supabase.from("news_suggestions").update({ status: "rejected" }).eq("id", id);
}

export async function restoreNews(id: string) {
  const { supabase } = await requireAdmin();
  await supabase.from("news_suggestions").update({ status: "pending" }).eq("id", id);
}

export async function deleteNews(id: string) {
  const { supabase } = await requireAdmin();
  await supabase.from("news_suggestions").delete().eq("id", id);
}

// Onaylanan haberi Basında listesine ya da Projelere ekler
export async function approveNews(id: string, target: "press" | "project") {
  const { supabase } = await requireAdmin();
  const { data: n } = await supabase.from("news_suggestions").select("*").eq("id", id).single();
  if (!n) return;
  if (target === "press") {
    await supabase.from("about_items").insert({
      kind: "press",
      year: (n.published_on ?? new Date().toISOString()).slice(0, 4),
      title: n.source ? `${n.source}: ${n.title}` : n.title,
      detail: n.summary,
      url: n.url,
      sort: -10,
    });
    updateTag("about");
  } else {
    const { data: row } = await supabase.from("settings").select("data").eq("id", 1).maybeSingle();
    const current = mergeSettings((row?.data as Partial<Settings>) ?? null);
    const project = { title: n.title, tagline: n.summary ?? "", text: n.summary ?? "", image: n.image_url ?? "", url: n.url, gallery: [], tags: [], award: "" };
    await supabase.from("settings").upsert({ id: 1, data: { ...current, projects: [project, ...current.projects] }, updated_at: new Date().toISOString() });
    updateTag("settings");
  }
  await supabase.from("news_suggestions").update({ status: "approved" }).eq("id", id);
}
