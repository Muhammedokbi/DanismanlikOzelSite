import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import { Gallery } from "@/components/Gallery";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { GALLERY_CATEGORIES } from "@/lib/types";

export const metadata: Metadata = {
  alternates: { canonical: "/galeri" },
  title: "Galeri",
  description: "Konferanslardan, uluslararası faaliyetlerden, ödül törenlerinden ve öğrencilerimle yürüttüğümüz projelerden kareler.",
};

export default async function Page() {
  const s = await getSettings();
  // Eğitim sayfasına taşınan projelerin fotoğrafları kendi sayfasında; burada tekrar edilmez
  const all = [
    ...s.gallery,
    ...s.projects.filter((p) => !p.education).flatMap((p) => p.gallery.map((url) => ({ url, caption: p.title, category: "Proje etkinlikleri" }))),
  ].filter((g) => g.url);
  const groups = [
    ...GALLERY_CATEGORIES.map((name) => ({ name, items: all.filter((g) => g.category === name) })),
    { name: "Diğer kareler", items: all.filter((g) => !g.category || !GALLERY_CATEGORIES.includes(g.category)) },
  ].filter((g) => g.items.length);
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Galeri", path: "/galeri" }]} />
      <header className="page-head">
        <h1 className="h-page">Galeri</h1>
        <p className="lede">Konferanslardan, uluslararası faaliyetlerden, törenlerden ve öğrencilerimle yürüttüğümüz projelerden kareler.</p>
        {groups.length > 1 ? (
          <nav className="gal-jump" aria-label="Galeri bölümleri">
            {groups.map((g, i) => <a key={g.name} href={`#gal-${i}`}>{g.name}</a>)}
          </nav>
        ) : null}
      </header>
      <div className="wrap" style={{ paddingBottom: 40 }}>
        {!all.length ? <p className="empty">Yakında burada.</p> : null}
        {groups.map((g, i) => (
          <section key={g.name} id={`gal-${i}`} className="gal-group" aria-labelledby={`gal-h-${i}`}>
            {groups.length > 1 ? <h2 id={`gal-h-${i}`} className="h-sec">{g.name}</h2> : null}
            <Gallery items={g.items} />
          </section>
        ))}
      </div>
    </>
  );
}
