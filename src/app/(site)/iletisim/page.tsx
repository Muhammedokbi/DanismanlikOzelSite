import type { Metadata } from "next";
import Link from "next/link";
import { getSettings } from "@/lib/data";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return { title: s.contact.title, description: s.contact.intro.slice(0, 160), alternates: { canonical: "/iletisim" } };
}

export default async function Page() {
  const s = await getSettings();
  const c = s.contact;
  const handle = s.instagram ? s.instagram.replace(/\/+$/, "").split("/").pop() : "";
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: c.title, path: "/iletisim" }]} />
      <header className="page-head">
        <h1 className="h-page">{c.title}</h1>
        {c.intro ? <p className="lede">{c.intro}</p> : null}
      </header>
      <div className="wrap contact-page">
        {s.email ? (
          <p className="contact-mail">
            <small>E-posta</small>
            <a href={`mailto:${s.email}`}>{s.email}</a>
          </p>
        ) : null}
        {c.topics.length ? (
          <section aria-labelledby="konular">
            <h2 id="konular" className="h-sec">Hangi konularda?</h2>
            <ul className="contact-topics">{c.topics.filter(Boolean).map((t) => <li key={t}>{t}</li>)}</ul>
          </section>
        ) : null}
        <section aria-labelledby="sosyal">
          <h2 id="sosyal" className="h-sec">Sosyal medya</h2>
          <ul className="press contact">
            {s.instagram ? <li><a href={s.instagram} target="_blank" rel="noopener"><small>Instagram</small>@{handle}</a></li> : null}
            {s.linkedin ? <li><a href={s.linkedin} target="_blank" rel="noopener"><small>LinkedIn</small>{s.name}</a></li> : null}
          </ul>
        </section>
        <p className="contact-note">
          Görüş ve önerileriniz için <Link href="/yorum">görüş ve geri bildirim formunu</Link> kullanabilirsiniz.
          {s.location ? <> · {s.location}</> : null}
        </p>
      </div>
    </>
  );
}
