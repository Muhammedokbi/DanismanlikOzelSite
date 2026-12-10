import type { Metadata } from "next";
import Link from "next/link";
import { getAboutItems, getSettings } from "@/lib/data";
import { paragraphs, waLink } from "@/lib/format";
import { Portrait } from "@/components/Portrait";
import type { AboutItem } from "@/lib/types";

export const metadata: Metadata = {
  alternates: { canonical: "/hakkimda" },
  title: "Hakkımda",
  description: "2011'den beri bilişim teknolojileri öğretmeni, Kdz. Ereğli BİLSEM'de kodlama, robotik ve yapay zekâ eğitimi. 2025 Yılın Öğretmeni. Özgeçmiş, ödüller ve basında çıkan haberler.",
};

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
                <li key={i.id}><Link href={`/basinda/${i.id}`}>{i.title}</Link></li>
              ))}
            </ul>
          </section>
        ) : null}
        <section aria-labelledby="iletisim">
          <h2 id="iletisim" className="h-sec" style={{ marginBottom: 12 }}>İletişim</h2>
          <ul className="press contact">
            {s.email ? <li><a href={`mailto:${s.email}`}><small>E-posta</small>{s.email}</a></li> : null}
            {s.whatsapp ? <li><a href={waLink(s.whatsapp, "Merhaba, bilgi almak istiyorum.")} target="_blank" rel="noopener"><small>WhatsApp</small>{phone(s.whatsapp)}</a></li> : null}
            {s.instagram ? <li><a href={s.instagram} target="_blank" rel="noopener"><small>Instagram</small>@{s.instagram.replace(/\/+$/, "").split("/").pop()}</a></li> : null}
            {s.linkedin ? <li><a href={s.linkedin} target="_blank" rel="noopener"><small>LinkedIn</small>{s.name}</a></li> : null}
          </ul>
          {s.location ? <p style={{ marginTop: 16, color: "var(--ink-2)" }}>{s.location}</p> : null}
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

/** 905385062548 → +90 538 506 25 48 */
function phone(n: string) {
  const d = n.replace(/\D/g, "");
  const m = d.match(/^90(\d{3})(\d{3})(\d{2})(\d{2})$/);
  return m ? `+90 ${m[1]} ${m[2]} ${m[3]} ${m[4]}` : `+${d}`;
}
