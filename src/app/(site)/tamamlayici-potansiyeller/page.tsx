import type { Metadata } from "next";
import Link from "next/link";
import { getSettings } from "@/lib/data";
import { paragraphs } from "@/lib/format";
import { Gallery } from "@/components/Gallery";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  const p = s.potentials;
  return { title: p.title, description: `${p.sub} ${p.idea}`.slice(0, 160), alternates: { canonical: "/tamamlayici-potansiyeller" } };
}

export default async function Page() {
  const s = await getSettings();
  const p = s.potentials;
  // Uygulamalardan fotoğraflar: Eğitim sayfasına taşınan aynı adlı projenin galerisi
  const project = s.projects.find((x) => x.title.toLocaleLowerCase("tr") === p.title.toLocaleLowerCase("tr"));
  const photos = (project?.gallery ?? []).map((url) => ({ url, caption: p.title }));
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Eğitim ve Mentörlük", path: "/egitim" }, { name: p.title, path: "/tamamlayici-potansiyeller" }]} />
      <header className="page-head">
        <Link className="back" href="/egitim">Eğitim ve Mentörlük</Link>
        <h1 className="h-page">{p.title}</h1>
        {p.sub ? <p className="edu-sub" style={{ fontSize: 24 }}>{p.sub}</p> : null}
        {p.status ? <p className="tp-status">{p.status}</p> : null}
      </header>
      <div className="wrap tp">
        {p.idea ? <blockquote className="tp-idea"><p>{p.idea}</p></blockquote> : null}
        {p.concepts.length ? (
          <section aria-labelledby="kavramlar">
            <h2 id="kavramlar" className="h-sec">Temel kavramlar</h2>
            <ul className="tp-concepts">{p.concepts.filter(Boolean).map((c) => <li key={c}>{c}</li>)}</ul>
          </section>
        ) : null}
        <ol className="edu-list">
          {p.sections.filter((x) => x.title).map((x, i) => (
            <li key={i}>
              <span className="edu-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="h-sec">{x.title}</h2>
                <div className="prose">{paragraphs(x.text).map((t, j) => <p key={j}>{t}</p>)}</div>
              </div>
            </li>
          ))}
        </ol>
        {photos.length ? (
          <section aria-labelledby="kareler" style={{ marginTop: 56 }}>
            <h2 id="kareler" className="h-sec" style={{ marginBottom: 24 }}>Uygulamalardan kareler</h2>
            <Gallery items={photos} />
          </section>
        ) : null}
      </div>
    </>
  );
}
