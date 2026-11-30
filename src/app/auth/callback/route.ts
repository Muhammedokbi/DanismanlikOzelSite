import { NextResponse, type NextRequest } from "next/server";
import { serverClient } from "@/lib/supabase/server";

// "Şifremi unuttum" e-postasındaki bağlantı buraya döner.
export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  const code = url.searchParams.get("code");
  const next = url.searchParams.get("next");
  if (code) {
    const supabase = await serverClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next && next.startsWith("/panel") ? next : "/panel", url.origin));
  }
  return NextResponse.redirect(new URL("/panel/giris?hata=baglanti", url.origin));
}
