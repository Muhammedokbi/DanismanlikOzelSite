import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import { ProjectGrid } from "@/components/Projects";

export const metadata: Metadata = {
  alternates: { canonical: "/projeler" },
  title: "Projeler",
  description: "Araştırma, teknoloji ve toplumsal etki projeleri.",
};

export default async function Page() {
  const s = await getSettings();
  return (
    <>
      <header className="page-head">
        <h1 className="h-page">Projeler</h1>
        <p className="lede">Yapay zekâdan kutup araştırmalarına, erişilebilir teknolojiden gençlik girişimciliğine.</p>
      </header>
      <div className="wrap" style={{ paddingBottom: 40 }}>
        <ProjectGrid items={s.projects.filter((p) => !p.education)} detailed />
      </div>
    </>
  );
}
