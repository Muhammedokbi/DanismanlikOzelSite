import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import Link from "next/link";
import { paragraphs, slugify } from "@/lib/format";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return { title: s.education.title, description: s.education.intro, alternates: { canonical: "/egitim" } };
}

export default async function Page() {
  const s = await getSettings();
  const e = s.education;
  const sections = e.sections.filter((x) => x.title);
  // Eğitim sayfasına taşınan projeler, aynı adlı bölümün altında bağlantı olarak görünür
  const linked = new Map(s.projects.filter((p) => p.education && p.title).map((p) => [p.title.toLocaleLowerCase("tr"), slugify(p.title)]));
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: e.title, path: "/egitim" }]} />
      <header className="page-head">
        <h1 className="h-page">{e.title}</h1>
        {e.intro ? <p className="lede">{e.intro}</p> : null}
      </header>
      <section className="wrap edu" aria-label={e.title}>
        <ol className="edu-list">
          {sections.map((x, i) => (
            <li key={i} id={`bolum-${i + 1}`}>
              <span className="edu-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="h-sec">{x.title}</h2>
                {x.sub ? <p className="edu-sub">{x.sub}</p> : null}
                <div className="prose">{paragraphs(x.text).map((p, j) => <p key={j}>{p}</p>)}</div>
                {x.title.toLocaleLowerCase("tr") === s.potentials.title.toLocaleLowerCase("tr") ? (
                  <p className="edu-more"><Link href="/tamamlayici-potansiyeller">Yaklaşımı ayrıntılı incele</Link></p>
                ) : linked.has(x.title.toLocaleLowerCase("tr")) ? (
                  <p className="edu-more"><Link href={`/projeler/${linked.get(x.title.toLocaleLowerCase("tr"))}`}>Uygulamalardan fotoğraflar</Link></p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
