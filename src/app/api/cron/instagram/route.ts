import { syncInstagram } from "@/lib/instagram";

// Vercel her gün çağırır (vercel.json). CRON_SECRET ile korunur.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Yetkisiz", { status: 401 });
  }
  try {
    const added = await syncInstagram();
    return Response.json({ ok: true, added });
  } catch (e) {
    return Response.json({ ok: false, error: e instanceof Error ? e.message : "hata" }, { status: 200 });
  }
}
