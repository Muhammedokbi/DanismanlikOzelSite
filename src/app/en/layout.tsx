import type { Metadata } from "next";
import Link from "next/link";
import { getSettings } from "@/lib/data";
import { themeVars } from "@/lib/themes";
import "../(site)/site.css";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    title: { default: `${s.name}, ${s.en.role}`, template: `%s · ${s.shortName}` },
    description: s.en.heroText,
    alternates: { canonical: "/en", languages: { tr: "/", en: "/en", "x-default": "/" } },
    openGraph: { locale: "en_US", siteName: s.name, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
  };
}

export default async function EnLayout({ children }: LayoutProps<"/en">) {
  const s = await getSettings();
  return (
    <div className="site" lang="en" style={themeVars(s.theme)}>
      <a className="skip" href="#content">Skip to content</a>
      <header className="top">
        <Link className="brand" href="/en" aria-label={s.name}><span className="mono" aria-hidden="true">MMB</span><span className="brand-name">{s.shortName}</span></Link>
        <nav className="top-nav" aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#complementary">Approach</a>
          <a href="#international">International</a>
          <a href="#about">About</a>
          <a href="#contact" className="nav-cta">Contact</a>
        </nav>
        <Link className="lang" href="/" hrefLang="tr" lang="tr">TR</Link>
      </header>
      <main id="content">{children}</main>
      <footer className="foot">
        <p className="sign" aria-hidden="true">{s.signature}</p>
        <ul className="foot-links">
          {s.linkedin ? <li><a href={s.linkedin} target="_blank" rel="noopener">LinkedIn</a></li> : null}
          {s.instagram ? <li><a href={s.instagram} target="_blank" rel="noopener">Instagram</a></li> : null}
          {s.email ? <li><a href={`mailto:${s.email}`}>{s.email}</a></li> : null}
        </ul>
        <p>Karadeniz Ereğli, Zonguldak, Türkiye</p>
      </footer>
    </div>
  );
}
