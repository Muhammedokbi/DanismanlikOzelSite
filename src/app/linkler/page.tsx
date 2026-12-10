import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getSettings, mentorshipOpen } from "@/lib/data";
import { slugify } from "@/lib/format";
// import { waLink } from "@/lib/format"; (WhatsApp bağlantısı şimdilik kapalı)
import { themeVars } from "@/lib/themes";
import s from "./linkler.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const st = await getSettings();
  return { title: `${st.shortName} · Bağlantılar`, description: st.hero.text };
}

export default async function Links() {
  const st = await getSettings();
  const last = st.projects.find((p) => p.title && p.award);
  const links = [
    // Başvuru şimdilik kapalı:
    // { href: "/basvur", label: "Başvuru ve iletişim", main: true },
    { href: "/hakkimda#iletisim", label: "İletişim kur", main: true },
    { href: "/projeler", label: "Projeler ve başarılar" },
    { href: "/galeri", label: "Galeri" },
    mentorshipOpen(st) ? { href: "/mentorluk", label: "Mentörlük" } : null,
    ...st.links.map((l) => ({ href: l.url, label: l.label })),
  ].filter(Boolean) as { href: string; label: string; main?: boolean }[];

  return (
    <main className={s.page} style={{ ...themeVars(st.theme), background: st.theme.paper, minHeight: "100dvh" }}>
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
        <Link className={s.latest} href={`/projeler/${slugify(last.title)}`}>
          <span className={s.hand}>Son başarı: {last.award}</span>
          <span>{last.title}</span>
        </Link>
      ) : null}
      <Link className={s.home} href="/">muzeyyenmerve.com</Link>
    </main>
  );
}
