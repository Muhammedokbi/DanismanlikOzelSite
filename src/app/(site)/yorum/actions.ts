"use server";

import { after } from "next/server";
import { moderateComment } from "@/lib/ai";
import { notifyAdmins } from "@/lib/push";
import { adminClient } from "@/lib/supabase/admin";

export type CommentState = { ok: boolean; error?: string };

const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? "").trim().slice(0, max);

export async function submitComment(_: CommentState, form: FormData): Promise<CommentState> {
  // Bot tuzağı
  const started = Number(form.get("t") ?? 0);
  if (clean(form.get("website"), 100) || (started && Date.now() - started < 3000)) return { ok: true };

  const name = clean(form.get("name"), 80);
  const role = clean(form.get("role"), 80);
  const text = clean(form.get("text"), 1200);
  if (!name) return { ok: false, error: "Adınızı yazın (kısaltabilirsiniz, örn. Ayşe K.)." };
  if (text.length < 20) return { ok: false, error: "Yorumunuz biraz kısa; en az bir iki cümle yazın." };
  if (form.get("consent") !== "on") return { ok: false, error: "Yorumunuzun sitede yayınlanmasına izin kutusunu işaretleyin." };

  const db = adminClient();
  try {
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count } = await db.from("comments").select("id", { count: "exact", head: true }).gte("created_at", since);
    if ((count ?? 0) >= 20) return { ok: false, error: "Şu an çok fazla yorum geldi. Lütfen biraz sonra tekrar deneyin." };
    const { data, error } = await db.from("comments").insert({ name, role: role || null, text }).select("id").single();
    if (error) throw error;

    after(async () => {
      // Yapay zekâ ön kontrolü: sonucu kaydeder, yayın kararı her zaman Merve Hoca'da
      try {
        const m = await moderateComment({ name, role, text });
        if (m) await db.from("comments").update({ ai_verdict: m.verdict, ai_reason: m.reason }).eq("id", data.id);
      } catch (e) {
        console.error("yorum kontrolü yapılamadı", e);
      }
      await notifyAdmins({ title: "Yeni yorum onay bekliyor", body: `${name}: ${text.slice(0, 80)}`, url: "/panel/yorumlar" }).catch(() => 0);
    });
  } catch (e) {
    console.error("yorum kaydedilemedi", e);
    return { ok: false, error: "Yorum şu an kaydedilemedi. Lütfen daha sonra tekrar deneyin." };
  }
  return { ok: true };
}
