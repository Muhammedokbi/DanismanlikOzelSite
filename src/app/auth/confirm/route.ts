import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { serverClient } from "@/lib/supabase/server";

// Tek kullanımlık bağlantı. Sohbet uygulamalarının "bağlantı önizlemesi" bağlantıyı
// kendi başına açıp harcamasın diye önce bir onay sayfası gösterilir; giriş butona basınca yapılır.
export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  // Bazı uygulamalar linkteki "&" işaretini "&amp;" yapıyor; ikisini de kabul et
  const q = (k: string) => url.searchParams.get(k) ?? url.searchParams.get(`amp;${k}`);
  const token_hash = q("token_hash") ?? "";
  const type = q("type") || "recovery";
  const next = q("next") ? safeNext(q("next")) : type === "recovery" ? "/panel/sifre" : "/panel";
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Panel</title>
<style>body{margin:0;min-height:100dvh;display:grid;place-items:center;background:#f5f2ea;font:16px/1.5 system-ui,sans-serif;color:#2b2f5e}main{background:#fff;border:1px solid #e3dccb;border-radius:20px;padding:28px 22px;width:min(92vw,380px);display:grid;gap:14px}h1{font-size:24px;margin:0}button{min-height:50px;border:0;border-radius:12px;background:#1f6f6b;color:#fff;font:600 16px system-ui;cursor:pointer}</style></head>
<body><main><h1>Panele giriş</h1><p>Şifreni belirlemek için devam et.</p>
<form method="post"><input type="hidden" name="token_hash" value="${esc(token_hash)}"><input type="hidden" name="type" value="${esc(type)}"><input type="hidden" name="next" value="${esc(next)}"><button style="width:100%">Devam et</button></form></main></body></html>`;
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const token_hash = String(form.get("token_hash") ?? "");
  const type = (String(form.get("type") ?? "") || "recovery") as EmailOtpType;
  const next = safeNext(String(form.get("next") ?? ""));
  const origin = request.nextUrl.origin;
  if (token_hash && type) {
    const supabase = await serverClient();
    const { error } = await supabase.auth.verifyOtp({ type, token_hash });
    if (!error) return NextResponse.redirect(new URL(next, origin), 303);
  }
  return NextResponse.redirect(new URL("/panel/giris?hata=baglanti", origin), 303);
}

function safeNext(n: string | null) {
  return n && n.startsWith("/panel") ? n : "/panel";
}
