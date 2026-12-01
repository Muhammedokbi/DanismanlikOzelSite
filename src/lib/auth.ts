import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { serverClient } from "./supabase/server";

// Panel sayfaları ve işlemleri bu fonksiyonla korunur.
// Giriş yoksa ya da kullanıcı admins tablosunda değilse giriş sayfasına yollar.
// Aynı istek içinde bir kez çalışır (layout + sayfa aynı sonucu paylaşır).
export const requireAdmin = cache(async () => {
  const supabase = await serverClient();
  // getClaims: oturum anahtarını yerelde doğrular (her seferinde sunucuya gitmez)
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (!userId) redirect("/panel/giris");
  const { data: row } = await supabase.from("admins").select("user_id").eq("user_id", userId).maybeSingle();
  if (!row) redirect("/panel/giris?hata=yetki");
  return { supabase, user: { id: userId } };
});
