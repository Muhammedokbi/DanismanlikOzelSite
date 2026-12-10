import type { NextConfig } from "next";

const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname : "";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: supabaseHost ? [{ protocol: "https", hostname: supabaseHost, pathname: "/storage/v1/object/public/**" }] : [],
  },
  experimental: {
    serverActions: { bodySizeLimit: "10mb" },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ];
  },
  async redirects() {
    // Eski PHP sayfalarından yenilerine kalıcı yönlendirme (Google sıralaması korunur)
    return [
      // www → çıplak alan adı (tek adres, Google'da çift sayfa olmasın)
      { source: "/:path*", has: [{ type: "host", value: "www.muzeyyenmerve.com" }], destination: "https://muzeyyenmerve.com/:path*", permanent: true },
      { source: "/projeler/tamamlayci-patansiyeller", destination: "/tamamlayici-potansiyeller", permanent: true },
      { source: "/projeler/tamamlayici-potansiyeller", destination: "/tamamlayici-potansiyeller", permanent: false },
      // Başvuru sayfası şimdilik kapalı: iletişim bölümüne yönlenir (geri açmak için bu satırı silin)
      { source: "/basvur", destination: "/hakkimda#iletisim", permanent: false },
      { source: "/blog/tubitak-2204c-final-2026", destination: "/blog/tubitak-2204d-final-2026", permanent: true },
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/hakkimda.php", destination: "/hakkimda", permanent: true },
      { source: "/ozgecmis.php", destination: "/hakkimda", permanent: true },
      { source: "/basarilar.php", destination: "/projeler", permanent: true },
      { source: "/basinda-biz.php", destination: "/hakkimda", permanent: true },
      { source: "/galeri.php", destination: "/galeri", permanent: true },
      { source: "/iletisim.php", destination: "/basvur", permanent: true },
      { source: "/blog/index.php", destination: "/blog", permanent: true },
      { source: "/admin/:path*", destination: "/panel", permanent: false },
      { source: "/basarilar", destination: "/projeler", permanent: false },
      { source: "/basarilar/:slug", destination: "/projeler", permanent: false },
      { source: "/panel/basarilar/:path*", destination: "/panel/ayarlar?sekme=projeler", permanent: false },
    ];
  },
};

export default nextConfig;
