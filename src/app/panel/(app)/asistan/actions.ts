"use server";

import { updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { mergeSettings } from "@/lib/defaults";
import { fetchLinkPreview, storeRemoteImage } from "@/lib/social";
import type { ProjectItem, Settings } from "@/lib/types";

// Asistanın önerdiği işlemler. Her biri panelde onaylandıktan sonra burada uygulanır.
export type AssistantAction =
  | { type: "add_press"; url: string; title?: string; year?: string; detail?: string }
  | { type: "remove_press"; title: string }
  | { type: "add_project"; title: string; tagline?: string; text?: string; url?: string; award?: string; tags?: string[] }
  | { type: "update_project"; title: string; field: "tagline" | "text" | "award" | "url" | "title"; value: string }
  | { type: "hide_project"; title: string }
  | { type: "show_project"; title: string }
  | { type: "add_award"; year: string; title: string; detail?: string }
  | { type: "set_text"; target: TextTarget; value: string };

type TextTarget = "hero.title" | "hero.text" | "hero.note" | "role" | "motto.line" | "apply.title" | "apply.text" | "mentorship.text";
const TEXT_TARGETS: TextTarget[] = ["hero.title", "hero.text", "hero.note", "role", "motto.line", "apply.title", "apply.text", "mentorship.text"];

export type AssistantContext = {
  projects: { title: string; hidden: boolean; award: string }[];
  press: string[];
  awards: string[];
  texts: Record<TextTarget, string>;
};

const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);
const norm = (t: string) => t.toLocaleLowerCase("tr").replace(/[^\p{L}\p{N}]+/gu, " ").trim();

function findProject(projects: ProjectItem[], title: string) {
  const n = norm(title);
  return projects.findIndex((p) => norm(p.title) === n) >= 0
    ? projects.findIndex((p) => norm(p.title) === n)
    : projects.findIndex((p) => norm(p.title).includes(n) || n.includes(norm(p.title)));
}

async function loadSettings() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("settings").select("data").eq("id", 1).maybeSingle();
  return { supabase, s: mergeSettings((data?.data as Partial<Settings>) ?? null) };
}

export async function getAssistantContext(): Promise<AssistantContext> {
  const { supabase, s } = await loadSettings();
  const { data: items } = await supabase.from("about_items").select("kind,title,year").order("sort");
  return {
    projects: s.projects.filter((p) => p.title).map((p) => ({ title: p.title, hidden: Boolean(p.hidden), award: p.award })),
    press: (items ?? []).filter((i) => i.kind === "press").map((i) => `${i.year ?? ""} ${i.title}`.trim()),
    awards: (items ?? []).filter((i) => i.kind === "award").map((i) => `${i.year ?? ""} ${i.title}`.trim()),
    texts: {
      "hero.title": s.hero.title,
      "hero.text": s.hero.text,
      "hero.note": s.hero.note,
      role: s.role,
      "motto.line": s.motto.line,
      "apply.title": s.apply.title,
      "apply.text": s.apply.text,
      "mentorship.text": s.mentorship.text,
    },
  };
}

export async function applyAssistantAction(a: AssistantAction): Promise<{ ok: boolean; message: string }> {
  try {
    switch (a.type) {
      case "add_press": {
        const { supabase } = await requireAdmin();
        let url: URL;
        try {
          url = new URL(clip(a.url, 600));
        } catch {
          return { ok: false, message: "Geçerli bir haber linki yok." };
        }
        const { data: dup } = await supabase.from("about_items").select("id").eq("kind", "press").eq("url", url.toString()).maybeSingle();
        if (dup) return { ok: false, message: "Bu haber zaten Basında listesinde." };
        const preview = await fetchLinkPreview(url.toString());
        const source = url.hostname.replace(/^www\./, "");
        const title = clip(a.title, 250) || preview?.title || source;
        const year = /^\d{4}$/.test(clip(a.year, 4)) ? clip(a.year, 4) : String(new Date().getFullYear());
        const { error } = await supabase.from("about_items").insert({
          kind: "press",
          year,
          title: title.includes(":") ? title : `${source}: ${title}`,
          detail: clip(a.detail, 600) || clip(preview?.description, 300) || null,
          url: url.toString(),
          sort: -30,
        });
        if (error) throw error;
        updateTag("about");
        return { ok: true, message: `Basında'ya eklendi: ${title}` };
      }
      case "remove_press": {
        const { supabase } = await requireAdmin();
        const { data: items } = await supabase.from("about_items").select("*").eq("kind", "press");
        const n = norm(a.title);
        const hit = (items ?? []).find((i) => norm(i.title).includes(n)) ?? (items ?? []).find((i) => n.includes(norm(i.title)));
        if (!hit) return { ok: false, message: "Bu başlıkta bir haber bulamadım." };
        // Silmek yerine "Haber önerileri" arşivine taşır; oradan geri alınabilir
        await supabase.from("news_suggestions").upsert(
          { title: hit.title, summary: hit.detail, url: hit.url ?? `kaldirilan:${hit.id}`, source: "Basından kaldırıldı", status: "rejected" },
          { onConflict: "url" },
        );
        await supabase.from("about_items").delete().eq("id", hit.id);
        updateTag("about");
        return { ok: true, message: `Kaldırıldı (Haber önerileri > Arşiv'den geri alınabilir): ${hit.title}` };
      }
      case "add_award": {
        const { supabase } = await requireAdmin();
        const { error } = await supabase.from("about_items").insert({ kind: "award", year: clip(a.year, 10), title: clip(a.title, 250), detail: clip(a.detail, 600) || null, sort: -30 });
        if (error) throw error;
        updateTag("about");
        return { ok: true, message: `Ödül eklendi: ${a.title}` };
      }
      default: {
        const { supabase, s } = await loadSettings();
        const projects = [...s.projects];
        let message = "";
        if (a.type === "add_project") {
          const title = clip(a.title, 120);
          if (!title) return { ok: false, message: "Proje adı yok." };
          if (findProject(projects, title) >= 0 && norm(projects[findProject(projects, title)].title) === norm(title)) return { ok: false, message: "Bu adda bir proje zaten var." };
          let image = "";
          if (a.url) {
            const p = await fetchLinkPreview(clip(a.url, 600)).catch(() => null);
            if (p?.image) image = (await storeRemoteImage(supabase, p.image, "projects")) ?? "";
          }
          projects.unshift({ title, tagline: clip(a.tagline, 200), text: clip(a.text, 3000), image, url: clip(a.url, 600), gallery: [], tags: (a.tags ?? []).map((t) => clip(t, 30)).filter(Boolean).slice(0, 5), award: clip(a.award, 40) });
          message = `Proje eklendi: ${title}`;
        } else if (a.type === "update_project" || a.type === "hide_project" || a.type === "show_project") {
          const i = findProject(projects, a.title);
          if (i < 0) return { ok: false, message: "Bu adda bir proje bulamadım." };
          if (a.type === "update_project") {
            if (!["tagline", "text", "award", "url", "title"].includes(a.field)) return { ok: false, message: "Bu alan değiştirilemez." };
            projects[i] = { ...projects[i], [a.field]: clip(a.value, a.field === "text" ? 3000 : 300) };
            message = `Güncellendi: ${projects[i].title}`;
          } else {
            projects[i] = { ...projects[i], hidden: a.type === "hide_project" };
            message = `${a.type === "hide_project" ? "Gizlendi" : "Yayına alındı"}: ${projects[i].title}`;
          }
        } else if (a.type === "set_text") {
          if (!TEXT_TARGETS.includes(a.target)) return { ok: false, message: "Bu metin değiştirilemez." };
          const value = clip(a.value, 600);
          const [k1, k2] = a.target.split(".") as [keyof Settings, string?];
          const next = k2 ? { ...s, [k1]: { ...(s[k1] as object), [k2]: value } } : { ...s, [k1]: value };
          const { error } = await supabase.from("settings").upsert({ id: 1, data: next, updated_at: new Date().toISOString() });
          if (error) throw error;
          updateTag("settings");
          return { ok: true, message: "Metin güncellendi." };
        } else {
          return { ok: false, message: "Bilinmeyen işlem." };
        }
        const { error } = await supabase.from("settings").upsert({ id: 1, data: { ...s, projects }, updated_at: new Date().toISOString() });
        if (error) throw error;
        updateTag("settings");
        return { ok: true, message };
      }
    }
  } catch (e) {
    return { ok: false, message: e instanceof Error ? `Yapılamadı: ${e.message}` : "Yapılamadı." };
  }
}
