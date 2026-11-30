"use server";

import { redirect } from "next/navigation";
import { serverClient } from "@/lib/supabase/server";

export async function setPassword(_: { error?: string }, form: FormData): Promise<{ error?: string }> {
  const p1 = String(form.get("p1") ?? "");
  const p2 = String(form.get("p2") ?? "");
  if (p1.length < 10) return { error: "Şifre en az 10 karakter olmalı." };
  if (p1 !== p2) return { error: "İki şifre aynı değil." };
  const supabase = await serverClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Bağlantının süresi dolmuş. Giriş ekranından 'Şifremi unuttum'u kullanın." };
  const { error } = await supabase.auth.updateUser({ password: p1 });
  if (error) return { error: `Şifre kaydedilemedi: ${error.message}` };
  redirect("/panel");
}
