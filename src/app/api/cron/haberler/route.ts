import { runNewsScan } from "@/lib/news";

export const maxDuration = 300;

// Vercel her gün çağırır (vercel.json). CRON_SECRET ile korunur.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Yetkisiz", { status: 401 });
  }
  try {
    return Response.json(await runNewsScan());
  } catch (e) {
    console.error("haber taraması", e);
    return Response.json({ added: 0, error: e instanceof Error ? e.message : "hata" });
  }
}
