import "server-only";
import { redirect } from "next/navigation";
import { serverClient } from "./supabase/server";

// Panel sayfaları ve işlemleri bu fonksiyonla korunur.
// Giriş yoksa ya da kullanıcı admins tablosunda değilse giriş sayfasına yollar.
export async function requireAdmin() {
  const supabase = await serverClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/panel/giris");
  const { data: row } = await supabase.from("admins").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!row) redirect("/panel/giris?hata=yetki");
  return { supabase, user };
}
