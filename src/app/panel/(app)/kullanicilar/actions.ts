"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { adminClient } from "@/lib/supabase/admin";

export type UserRow = { id: string; email: string; created_at: string; last_sign_in_at: string | null; isMe: boolean };
export type Result = { ok: boolean; message?: string };

const MIN = 8;

export async function listPanelUsers(): Promise<UserRow[]> {
  const { user } = await requireAdmin();
  const db = adminClient();
  const [{ data: admins }, { data: list }] = await Promise.all([db.from("admins").select("user_id"), db.auth.admin.listUsers({ perPage: 1000 })]);
  const ids = new Set((admins ?? []).map((a) => a.user_id as string));
  return (list?.users ?? [])
    .filter((u) => ids.has(u.id))
    .map((u) => ({ id: u.id, email: u.email ?? "", created_at: u.created_at, last_sign_in_at: u.last_sign_in_at ?? null, isMe: u.id === user.id }))
    .sort((a, b) => a.created_at.localeCompare(b.created_at));
}

export async function addPanelUser(_: Result, f: FormData): Promise<Result> {
  await requireAdmin();
  const email = String(f.get("email") ?? "").trim().toLowerCase();
  const password = String(f.get("password") ?? "");
  if (!/^\S+@\S+\.\S+$/.test(email)) return { ok: false, message: "Geçerli bir e-posta yazın." };
  if (password.length < MIN) return { ok: false, message: `Şifre en az ${MIN} karakter olmalı.` };
  const db = adminClient();
  const { data: list } = await db.auth.admin.listUsers({ perPage: 1000 });
  let id = list?.users.find((u) => u.email?.toLowerCase() === email)?.id;
  if (id) {
    const { error } = await db.auth.admin.updateUserById(id, { password });
    if (error) return { ok: false, message: `Kaydedilemedi: ${error.message}` };
  } else {
    const { data, error } = await db.auth.admin.createUser({ email, password, email_confirm: true });
    if (error || !data.user) return { ok: false, message: `Kullanıcı açılamadı: ${error?.message ?? ""}` };
    id = data.user.id;
  }
  const { error } = await db.from("admins").upsert({ user_id: id });
  if (error) return { ok: false, message: `Yetki verilemedi: ${error.message}` };
  revalidatePath("/panel/kullanicilar");
  return { ok: true, message: `${email} panele eklendi.` };
}

export async function setPanelPassword(_: Result, f: FormData): Promise<Result> {
  await requireAdmin();
  const id = String(f.get("id") ?? "");
  const password = String(f.get("password") ?? "");
  if (password.length < MIN) return { ok: false, message: `Şifre en az ${MIN} karakter olmalı.` };
  const db = adminClient();
  const { data: isAdmin } = await db.from("admins").select("user_id").eq("user_id", id).maybeSingle();
  if (!isAdmin) return { ok: false, message: "Bu kullanıcı panelde değil." };
  const { error } = await db.auth.admin.updateUserById(id, { password });
  if (error) return { ok: false, message: `Değiştirilemedi: ${error.message}` };
  return { ok: true, message: "Şifre değiştirildi." };
}

export async function removePanelUser(id: string): Promise<Result> {
  const { user } = await requireAdmin();
  if (id === user.id) return { ok: false, message: "Kendi erişimini kaldıramazsın." };
  const db = adminClient();
  const { count } = await db.from("admins").select("user_id", { count: "exact", head: true });
  if ((count ?? 0) <= 1) return { ok: false, message: "Son kullanıcı kaldırılamaz." };
  await db.from("admins").delete().eq("user_id", id);
  // Hesabı da kapat ki eski şifreyle hiçbir şekilde giremesin
  await db.auth.admin.deleteUser(id);
  revalidatePath("/panel/kullanicilar");
  return { ok: true, message: "Erişim kaldırıldı." };
}
