import type { Metadata } from "next";
import { getAboutItems, getSettings } from "@/lib/data";
import { paragraphs } from "@/lib/format";
import { Portrait } from "@/components/Portrait";
import type { AboutItem } from "@/lib/types";

export const metadata: Metadata = { title: "Hakkımda" };

export default async function Page() {
  const [s, items] = await Promise.all([getSettings(), getAboutItems()]);
  const awards = items.filter((i) => i.kind === "award");
  const timeline = items.filter((i) => i.kind === "timeline");
  const press = items.filter((i) => i.kind === "press");

  return (
    <div className="sec about">
      <Portrait src={s.portrait} alt={s.name} note={s.hero.note} priority />
      <div style={{ display: "grid", gap: 56 }}>
        <section>
          <h1 className="h-page">{s.about.title}</h1>
          <div className="prose" style={{ marginTop: 24 }}>{paragraphs(s.about.text).map((p, i) => <p key={i}>{p}</p>)}</div>
        </section>
        <Timeline id="oduller" title="Ödüller" items={awards} />
        <Timeline id="ozgecmis" title="Özgeçmiş" items={timeline} />
        {press.length ? (
          <section aria-labelledby="basin">
            <h2 id="basin" className="h-sec" style={{ marginBottom: 12 }}>Basında</h2>
            <ul className="press">
              {press.map((i) => (
                <li key={i.id}>{i.url ? <a href={i.url} target="_blank" rel="noopener">{i.title}</a> : <span>{i.title}</span>}</li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  );
}

function Timeline({ id, title, items }: { id: string; title: string; items: AboutItem[] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="h-sec" style={{ marginBottom: 24 }}>{title}</h2>
      <ul className="timeline">
        {items.map((i) => (
          <li key={i.id}>
            {i.year ? <span className="yr">{i.year}</span> : null}
            <b>{i.title}</b>
            {i.detail ? <span>{i.detail}</span> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
