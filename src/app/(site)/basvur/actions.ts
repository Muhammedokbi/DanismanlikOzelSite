"use server";

import { revalidateTag } from "next/cache";
import { after } from "next/server";
import { notifyAdmins } from "@/lib/push";
import { adminClient } from "@/lib/supabase/admin";

export type ApplyState = { ok: boolean; error?: string };

const clean = (v: FormDataEntryValue | null, max = 200) => String(v ?? "").trim().slice(0, max);

export async function submitApplication(_: ApplyState, form: FormData): Promise<ApplyState> {
  // Bot tuzağı: gizli alan doluysa ya da form 3 saniyeden kısa sürede gönderildiyse sessizce kabul et.
  const started = Number(form.get("t") ?? 0);
  if (clean(form.get("website")) || (started && Date.now() - started < 3000)) return { ok: true };

  const data = {
    student_name: clean(form.get("student_name"), 120),
    parent_name: clean(form.get("parent_name"), 120),
    phone: clean(form.get("phone"), 30),
    email: clean(form.get("email"), 160) || null,
    grade: clean(form.get("grade"), 40) || null,
    program: clean(form.get("program"), 160) || null,
    message: clean(form.get("message"), 2000) || null,
    kvkk_consent: form.get("kvkk") === "on",
    parent_consent: form.get("parent") === "on",
  };

  if (!data.student_name || !data.parent_name) return { ok: false, error: "Öğrenci ve veli adını yazın." };
  const digits = data.phone.replace(/\D/g, "");
  if (digits.length < 10) return { ok: false, error: "Telefon numarasını kontrol edin (en az 10 rakam)." };
  if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) return { ok: false, error: "E-posta adresini kontrol edin." };
  if (!data.kvkk_consent) return { ok: false, error: "Devam etmek için KVKK metnini onaylayın." };
  if (!data.parent_consent) return { ok: false, error: "Veli izni kutusunu işaretleyin." };

  try {
    const db = adminClient();
    // Aynı numaradan 10 dakikada en fazla 2 başvuru; toplamda dakikada 10 başvuru (spam koruması)
    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const [same, burst] = await Promise.all([
      db.from("applications").select("id", { count: "exact", head: true }).eq("phone", data.phone).gte("created_at", since),
      db.from("applications").select("id", { count: "exact", head: true }).gte("created_at", new Date(Date.now() - 60 * 1000).toISOString()),
    ]);
    if ((same.count ?? 0) >= 2) return { ok: true };
    if ((burst.count ?? 0) >= 10) return { ok: false, error: "Şu an çok yoğunuz. Birkaç dakika sonra tekrar deneyin ya da WhatsApp'tan yazın." };
    const { error } = await db.from("applications").insert(data);
    if (error) throw error;
  } catch (e) {
    console.error("başvuru kaydedilemedi", e);
    return { ok: false, error: "Başvuru şu an kaydedilemedi. Lütfen WhatsApp'tan yazın." };
  }
  revalidateTag("applications", "max");
  after(() =>
    notifyAdmins({
      title: "Yeni başvuru",
      body: `${data.student_name}${data.grade ? ` (${data.grade})` : ""}, veli: ${data.parent_name}`,
      url: "/panel/basvurular",
    }).catch(() => 0),
  );
  return { ok: true };
}
