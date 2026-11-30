import { ImageResponse } from "next/og";
import { getSettings } from "@/lib/data";

export const alt = "Müzeyyen Merve Bakangöz";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// WhatsApp/Instagram'da paylaşılan sayfaların kapak görseli (fotoğrafı olmayan sayfalar için)
export default async function OG() {
  const s = await getSettings();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F8F5EF", padding: 72, borderLeft: "18px solid #B08D57" }}>
        <div style={{ display: "flex", fontSize: 34, color: "#586076" }}>{s.role}</div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.05, color: "#1B2540", maxWidth: 980 }}>{s.hero.title}</div>
        <div style={{ display: "flex", fontSize: 36, color: "#85652F" }}>{s.name}</div>
      </div>
    ),
    size,
  );
}
