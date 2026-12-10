import type { Metadata } from "next";
import Link from "next/link";
import { getAboutItems } from "@/lib/data";
import { outlet, pressGroup, PRESS_GROUPS } from "@/lib/press";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Basında",
  description: "Müzeyyen Merve Bakangöz ve öğrencilerinin çalışmaları hakkında ulusal basında, resmî kurum yayınlarında ve yerel basında çıkan haberler.",
  alternates: { canonical: "/basinda" },
};

export default async function Page() {
  const items = (await getAboutItems()).filter((i) => i.kind === "press");
  const rows = items
    .map((i) => ({ ...i, ...outlet(i.title) }))
    .sort((a, b) => (b.year ?? "").localeCompare(a.year ?? ""));
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Basında", path: "/basinda" }]} />
      <header className="page-head">
        <h1 className="h-page">Basında</h1>
        <p className="lede">Öğrencilerimle yürüttüğümüz çalışmalar ve mesleki faaliyetlerim hakkında yayımlanan haberler.</p>
      </header>
      <div className="wrap media-archive">
        {PRESS_GROUPS.map((g) => {
          const list = rows.filter((r) => pressGroup(r.source) === g);
          if (!list.length) return null;
          return (
            <section key={g} aria-labelledby={`g-${g}`} className="media-group">
              <h2 id={`g-${g}`} className="h-sec">{g}</h2>
              <ul className="media-list">
                {list.map((r) => (
                  <li key={r.id}>
                    <p className="media-meta">{r.source ? <span>{r.source}</span> : null}{r.year ? <span>{r.year}</span> : null}</p>
                    <h3><Link href={`/basinda/${r.id}`}>{r.headline}</Link></h3>
                    {r.detail ? <p className="media-desc">{r.detail}</p> : null}
                    {r.url ? <a className="media-out" href={r.url} target="_blank" rel="noopener">Orijinal haber<span className="sr-only"> ({r.source || "dış bağlantı"}, yeni sekmede açılır)</span></a> : null}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
