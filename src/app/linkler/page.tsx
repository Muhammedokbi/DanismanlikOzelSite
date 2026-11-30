import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAchievements, getSettings } from "@/lib/data";
import { waLink } from "@/lib/format";
import s from "./linkler.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const st = await getSettings();
  return { title: `${st.shortName} · Bağlantılar`, description: st.hero.text };
}

export default async function Links() {
  const [st, latest] = await Promise.all([getSettings(), getAchievements(1)]);
  const last = latest[0];
  const links = [
    { href: "/basvur", label: "Mentörlük başvurusu", main: true },
    st.whatsapp ? { href: waLink(st.whatsapp, "Merhaba, mentörlük hakkında bilgi almak istiyorum."), label: "WhatsApp'tan yaz" } : null,
    { href: "/basarilar", label: "Başarı Duvarı" },
    { href: "/mentorluk", label: "Programlar" },
    ...st.links.map((l) => ({ href: l.url, label: l.label })),
  ].filter(Boolean) as { href: string; label: string; main?: boolean }[];

  return (
    <main className={s.page} style={{ ["--accent" as string]: st.accent }}>
      <div className={s.avatar}>
        {st.portrait ? <Image src={st.portrait} alt="" fill sizes="96px" priority /> : null}
      </div>
      <h1 className={s.name}>{st.name}</h1>
      <p className={s.role}>{st.hero.note}</p>
      <ul className={s.list}>
        {links.map((l) => (
          <li key={l.href}>
            {l.href.startsWith("/") ? (
              <Link className={l.main ? `${s.link} ${s.main}` : s.link} href={l.href}>{l.label}</Link>
            ) : (
              <a className={s.link} href={l.href} target="_blank" rel="noopener">{l.label}</a>
            )}
          </li>
        ))}
      </ul>
      {last ? (
        <Link className={s.latest} href={`/basarilar/${last.slug}`}>
          <span className={s.hand}>Son başarı</span>
          <span>{last.title}</span>
        </Link>
      ) : null}
      <Link className={s.home} href="/">muzeyyenmerve.com</Link>
    </main>
  );
}
