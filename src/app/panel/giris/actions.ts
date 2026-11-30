"use server";

import { redirect } from "next/navigation";
import { serverClient } from "@/lib/supabase/server";

export async function signIn(_: { error?: string }, form: FormData): Promise<{ error?: string }> {
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!email || !password) return { error: "E-posta ve şifreyi yazın." };
  const supabase = await serverClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "E-posta ya da şifre hatalı." };
  redirect("/panel");
}

export async function signOut() {
  const supabase = await serverClient();
  await supabase.auth.signOut();
  redirect("/panel/giris");
}

export async function requestReset(_: { error?: string; ok?: boolean }, form: FormData): Promise<{ error?: string; ok?: boolean }> {
  const email = String(form.get("email") ?? "").trim();
  if (!email) return { error: "E-posta adresinizi yazın." };
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? "https://muzeyyenmerve.com";
  const supabase = await serverClient();
  await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/panel/sifre` });
  // Hesap olsun olmasın aynı yanıt (e-posta tahmin edilemesin)
  return { ok: true };
}
