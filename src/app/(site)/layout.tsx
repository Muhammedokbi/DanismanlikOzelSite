import type { Metadata } from "next";
import Link from "next/link";
import { getSettings } from "@/lib/data";
import { MENU_HREF } from "@/lib/nav";
import { MobileMenu } from "@/components/MobileMenu";
import { WhatsAppFloat } from "@/components/WhatsApp";
import { themeVars } from "@/lib/themes";
import "./site.css";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    title: { default: s.name, template: `%s · ${s.shortName}` },
    description: s.hero.text,
    openGraph: { siteName: s.name, locale: "tr_TR", type: "website", images: ["/opengraph-image"] },
  };
}

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const s = await getSettings();
  const items = s.menu.filter((m) => m.visible).map((m) => ({ href: MENU_HREF[m.key], label: m.label }));

  return (
    <div className="site" style={themeVars(s.theme)}>
      <a className="skip" href="#icerik">İçeriğe geç</a>
      <header className="top">
        <Link className="brand" href="/" aria-label={s.name}><span className="mono" aria-hidden="true">MMB</span><span className="brand-name">{s.shortName}</span></Link>
        <nav className="top-nav" aria-label="Ana menü">
          {items.map((i) => (
            <Link key={i.href} href={i.href} className={i.href === "/basvur" ? "nav-cta" : undefined}>{i.label}</Link>
          ))}
        </nav>
        <Link className="lang" href="/en" hrefLang="en" lang="en">EN</Link>
        <MobileMenu items={items} />
      </header>
      <main id="icerik">{children}</main>
      <footer className="foot">
        <p className="sign" aria-hidden="true">{s.signature}</p>
        <ul className="foot-links">
          {s.instagram ? <li><a href={s.instagram} target="_blank" rel="noopener">Instagram</a></li> : null}
          {s.linkedin ? <li><a href={s.linkedin} target="_blank" rel="noopener">LinkedIn</a></li> : null}
          {s.email ? <li><a href={`mailto:${s.email}`}>{s.email}</a></li> : null}
          <li><Link href="/kvkk">KVKK</Link></li>
        </ul>
        <p>{s.location}</p>
      </footer>
      <WhatsAppFloat number={s.whatsapp} />
    </div>
  );
}
