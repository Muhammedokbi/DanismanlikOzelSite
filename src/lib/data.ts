import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { mergeSettings } from "./defaults";
import { publicClient } from "./supabase/public";
import { isConfigured } from "./supabase/env";
import type { AboutItem, Achievement, Post, Program, Settings } from "./types";

// Herkese açık sayfaların okuduğu veriler. Panelde bir şey kaydedilince
// ilgili etiket (tag) yenilenir, site anında güncellenir.

/** Mentörlük menüde gizliyse sayfaları ve bağlantıları da kapalıdır. */
export function mentorshipOpen(s: Settings): boolean {
  return s.menu.some((m) => m.key === "mentorluk" && m.visible);
}

export async function getSettings(): Promise<Settings> {
  "use cache";
  cacheLife("max");
  cacheTag("settings");
  if (!isConfigured) return mergeSettings(null);
  const { data } = await publicClient().from("settings").select("data").eq("id", 1).maybeSingle();
  const s = mergeSettings((data?.data as Partial<Settings>) ?? null);
  // Panelde "Sitede gizle" denen projeler sitede görünmez
  const visible = s.projects.filter((p) => !p.hidden);
  // "Proje fotoğraflarını göster" kapalıyken fotoğraflar silinmez, sadece sitede gösterilmez
  return { ...s, projects: s.projectPhotos ? visible : visible.map((p) => ({ ...p, image: "", gallery: [] })) };
}

export async function getAchievements(limit?: number): Promise<Achievement[]> {
  "use cache";
  cacheLife("max");
  cacheTag("achievements");
  if (!isConfigured) return [];
  let q = publicClient()
    .from("achievements")
    .select("*")
    .eq("published", true)
    .order("happened_on", { ascending: false })
    .order("created_at", { ascending: false });
  if (limit) q = q.limit(limit);
  const { data } = await q;
  return (data as Achievement[]) ?? [];
}

export async function getAchievement(slug: string): Promise<Achievement | null> {
  "use cache";
  cacheLife("max");
  cacheTag("achievements");
  if (!isConfigured) return null;
  const { data } = await publicClient().from("achievements").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  return (data as Achievement) ?? null;
}

export async function getPrograms(): Promise<Program[]> {
  "use cache";
  cacheLife("max");
  cacheTag("programs");
  if (!isConfigured) return [];
  const { data } = await publicClient().from("programs").select("*").eq("published", true).order("sort").order("created_at");
  return (data as Program[]) ?? [];
}

export async function getProgram(slug: string): Promise<Program | null> {
  "use cache";
  cacheLife("max");
  cacheTag("programs");
  if (!isConfigured) return null;
  const { data } = await publicClient().from("programs").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  return (data as Program) ?? null;
}

export async function getPosts(limit?: number): Promise<Post[]> {
  "use cache";
  cacheLife("max");
  cacheTag("posts");
  if (!isConfigured) return [];
  let q = publicClient().from("posts").select("*").eq("published", true).order("published_on", { ascending: false });
  if (limit) q = q.limit(limit);
  const { data } = await q;
  return (data as Post[]) ?? [];
}

export async function getPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("max");
  cacheTag("posts");
  if (!isConfigured) return null;
  const { data } = await publicClient().from("posts").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  return (data as Post) ?? null;
}

export async function getApprovedComments(): Promise<{ quote: string; name: string; role: string }[]> {
  "use cache";
  cacheLife("max");
  cacheTag("comments");
  if (!isConfigured) return [];
  const { data, error } = await publicClient().from("comments").select("name, role, text").eq("status", "approved").order("created_at", { ascending: false }).limit(12);
  if (error) return [];
  return (data ?? []).map((c) => ({ quote: c.text as string, name: c.name as string, role: (c.role as string | null) ?? "" }));
}

export async function getAboutItems(): Promise<AboutItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag("about");
  if (!isConfigured) return [];
  const { data } = await publicClient().from("about_items").select("*").order("sort").order("year", { ascending: false });
  return (data as AboutItem[]) ?? [];
}
