import type { Metadata } from "next";
import Link from "next/link";
import { getSettings } from "@/lib/data";
import { paragraphs } from "@/lib/format";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return { title: s.international.title, description: s.international.intro.slice(0, 160), alternates: { canonical: "/uluslararasi" } };
}

export default async function Page() {
  const s = await getSettings();
  const t = s.international;
  const items = t.items.filter((i) => i.title);
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: t.title, path: "/uluslararasi" }]} />
      <header className="page-head">
        <h1 className="h-page">{t.title}</h1>
        {t.intro ? <p className="lede">{t.intro}</p> : null}
      </header>
      <div className="wrap">
        <ul className="intl-list">
          {items.map((i, k) => (
            <li key={k}>
              <div className="intl-meta">
                {i.date ? <span>{i.date}</span> : null}
                {i.place ? <span>{i.place}</span> : null}
              </div>
              <div>
                <h2 className="intl-title">{i.url ? <Link href={i.url}>{i.title}</Link> : i.title}</h2>
                <dl className="intl-facts">
                  {i.role ? <div><dt>Görevim</dt><dd>{i.role}</dd></div> : null}
                  {i.org ? <div><dt>Kurum</dt><dd>{i.org}</dd></div> : null}
                </dl>
                {i.text ? <div className="prose">{paragraphs(i.text).map((p, j) => <p key={j}>{p}</p>)}</div> : null}
              </div>
            </li>
          ))}
        </ul>
        <p className="intl-note">Uluslararası proje ortaklıkları ve iş birlikleri için <Link href="/iletisim">iletişim</Link> sayfasından ulaşabilirsiniz.</p>
      </div>
    </>
  );
}
