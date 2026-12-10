import type { Metadata } from "next";
import Link from "next/link";
import { getAboutItems, getSettings } from "@/lib/data";
import { paragraphs } from "@/lib/format";
import { Portrait } from "@/components/Portrait";
import type { AboutItem } from "@/lib/types";
import { BreadcrumbJsonLd, ProfileJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/hakkimda" },
  title: "Hakkımda",
  description: "2011'den beri bilişim teknolojileri öğretmeni, Kdz. Ereğli BİLSEM'de kodlama, robotik ve yapay zekâ eğitimi. 2025 Yılın Öğretmeni. Özgeçmiş, ödüller ve basında çıkan haberler.",
};

export default async function Page() {
  const [s, items] = await Promise.all([getSettings(), getAboutItems()]);
  const awards = items.filter((i) => i.kind === "award");
  const timeline = items.filter((i) => i.kind === "timeline");
  const isDegree = (i: AboutItem) => /lisans|doktora/i.test(i.title);
  const degrees = timeline.filter(isDegree).sort((a, b) => (b.year ?? "").localeCompare(a.year ?? ""));
  const duties = timeline.filter((i) => !isDegree(i));
  const press = items.filter((i) => i.kind === "press").sort((a, b) => (b.year ?? "").localeCompare(a.year ?? ""));
  const intl = s.international.items.filter((i) => i.title);

  return (
    <div className="sec about">
      <ProfileJsonLd s={s} />
      <BreadcrumbJsonLd items={[{ name: "Hakkımda", path: "/hakkimda" }]} />
      <Portrait src={s.portrait} alt={s.name} note={s.hero.note} priority />
      <div style={{ display: "grid", gap: 56 }}>
        <section>
          <h1 className="h-page">{s.about.title}</h1>
          <p className="about-role">{s.role}</p>
          <div className="prose" style={{ marginTop: 24 }}>{paragraphs(s.about.text).map((p, i) => <p key={i}>{p}</p>)}</div>
        </section>
        <Timeline id="egitim-gecmisi" title="Eğitim geçmişi" items={degrees} />
        <Timeline id="ozgecmis" title="Mesleki görevler ve deneyim" items={duties} />
        <Timeline id="oduller" title="Ödüller ve temsil" items={awards} />
        {intl.length ? (
          <section aria-labelledby="uluslararasi">
            <h2 id="uluslararasi" className="h-sec" style={{ marginBottom: 24 }}>Uluslararası çalışmalar</h2>
            <ul className="timeline">
              {intl.slice(0, 5).map((i, k) => (
                <li key={k}>
                  {i.date ? <span className="yr">{i.date}</span> : null}
                  <b>{i.title}</b>
                  <span>{[i.role, i.place].filter(Boolean).join(" · ")}</span>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: 16 }}><Link className="more-link" href="/uluslararasi">Tüm uluslararası çalışmalar</Link></p>
          </section>
        ) : null}
        {press.length ? (
          <section aria-labelledby="basin">
            <h2 id="basin" className="h-sec" style={{ marginBottom: 12 }}>Basında</h2>
            <ul className="press">
              {press.slice(0, 5).map((i) => (
                <li key={i.id}><Link href={`/basinda/${i.id}`}>{i.title}</Link></li>
              ))}
            </ul>
            <p style={{ marginTop: 16 }}><Link className="more-link" href="/basinda">Tüm haberler</Link></p>
          </section>
        ) : null}
        <section aria-labelledby="iletisim">
          <h2 id="iletisim" className="h-sec" style={{ marginBottom: 12 }}>İletişim</h2>
          <ul className="press contact">
            {s.email ? <li><a href={`mailto:${s.email}`}><small>E-posta</small>{s.email}</a></li> : null}
            {s.instagram ? <li><a href={s.instagram} target="_blank" rel="noopener"><small>Instagram</small>@{s.instagram.replace(/\/+$/, "").split("/").pop()}</a></li> : null}
            {s.linkedin ? <li><a href={s.linkedin} target="_blank" rel="noopener"><small>LinkedIn</small>{s.name}</a></li> : null}
          </ul>
          <p style={{ marginTop: 16 }}><Link className="more-link" href="/iletisim">İletişim sayfası</Link></p>
        </section>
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

