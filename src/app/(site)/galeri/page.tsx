import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import { Gallery } from "@/components/Gallery";

export const metadata: Metadata = {
  alternates: { canonical: "/galeri" }, title: "Galeri", description: "Zirvelerden, projelerden ve öğrencilerimle çalışmalardan kareler." };

export default async function Page() {
  const s = await getSettings();
  const all = [...s.gallery, ...s.projects.flatMap((p) => p.gallery.map((url) => ({ url, caption: p.title })))];
  return (
    <>
      <header className="page-head">
        <h1 className="h-page">Galeri</h1>
        <p className="lede">Zirvelerden, projelerden ve öğrencilerimle çalışmalardan kareler.</p>
      </header>
      <div className="wrap" style={{ paddingBottom: 40 }}>
        {all.length ? <Gallery items={all} /> : <p className="empty">Yakında burada.</p>}
      </div>
    </>
  );
}
