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
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#FFFBF5", padding: 72, borderLeft: `18px solid ${s.accent}` }}>
        <div style={{ display: "flex", fontSize: 34, color: "#6B5B50" }}>{s.hero.note}</div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.05, color: "#2E2520", maxWidth: 980 }}>{s.hero.title}</div>
        <div style={{ display: "flex", fontSize: 36, color: s.accent }}>{s.name}</div>
      </div>
    ),
    size,
  );
}
