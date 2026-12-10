import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import { paragraphs } from "@/lib/format";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return { title: s.education.title, description: s.education.intro, alternates: { canonical: "/egitim" } };
}

export default async function Page() {
  const s = await getSettings();
  const e = s.education;
  const sections = e.sections.filter((x) => x.title);
  return (
    <>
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
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
