"use server";

import { revalidateTag } from "next/cache";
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
    const { error } = await adminClient().from("applications").insert(data);
    if (error) throw error;
  } catch (e) {
    console.error("başvuru kaydedilemedi", e);
    return { ok: false, error: "Başvuru şu an kaydedilemedi. Lütfen WhatsApp'tan yazın." };
  }
  revalidateTag("applications", "max");
  return { ok: true };
}
