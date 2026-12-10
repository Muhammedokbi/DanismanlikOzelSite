import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import { ProjectGrid } from "@/components/Projects";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { PROJECT_CATEGORIES } from "@/lib/types";

export const metadata: Metadata = {
  alternates: { canonical: "/projeler" },
  title: "Projeler",
  description: "Bilimsel araştırmalar, eğitim teknolojileri, robotik ve sosyal sorumluluk alanlarında öğrencilerimle yürüttüğümüz projeler.",
};

export default async function Page() {
  const s = await getSettings();
  const list = s.projects.filter((p) => !p.education && p.title);
  // Kategoriler panelde seçilir; sıralama sabit listeye göre, kategorisizler en sonda
  const names = [...PROJECT_CATEGORIES, ...new Set(list.map((p) => p.category).filter((c): c is string => !!c && !PROJECT_CATEGORIES.includes(c)))];
  const groups = [
    ...names.map((name) => ({ name, items: list.filter((p) => p.category === name) })),
    { name: "Diğer projeler", items: list.filter((p) => !p.category) },
  ].filter((g) => g.items.length);
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Projeler", path: "/projeler" }]} />
      <header className="page-head">
        <h1 className="h-page">Projeler</h1>
        <p className="lede">Yapay zekâdan kutup araştırmalarına, erişilebilir teknolojiden gençlik girişimciliğine.</p>
      </header>
      <div className="wrap" style={{ paddingBottom: 40 }}>
        {groups.length > 1 ? (
          groups.map((g) => (
            <section key={g.name} className="proj-group" aria-labelledby={`k-${g.name}`}>
              <h2 id={`k-${g.name}`} className="h-sec">{g.name}</h2>
              <ProjectGrid items={g.items} detailed />
            </section>
          ))
        ) : (
          <ProjectGrid items={list} detailed />
        )}
      </div>
    </>
  );
}
