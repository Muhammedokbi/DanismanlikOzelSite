import type { Metadata } from "next";
import Link from "next/link";
import { getSettings } from "@/lib/data";
import { MENU_HREF } from "@/lib/nav";
import { MobileMenu } from "@/components/MobileMenu";
// import { WhatsAppFloat } from "@/components/WhatsApp";
import { themeVars } from "@/lib/themes";
import { cacheLife } from "next/cache";
import "./site.css";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    title: { default: s.name, template: `%s · ${s.shortName}` },
    description: s.hero.text,
    openGraph: { siteName: s.name, locale: "tr_TR", type: "website", images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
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
        <div className="foot-card">
          <p className="foot-name">{s.name}</p>
          {s.footerRole ? <p className="foot-role">{s.footerRole}</p> : null}
          <hr />
          <p className="foot-links">
            <Link href="/yorum">Görüş ve Geri Bildirim</Link>
            <span aria-hidden="true"> · </span>
            <Link href="/hakkimda#iletisim">İletişim</Link>
            <span aria-hidden="true"> · </span>
            <Link href="/kvkk">KVKK</Link>
          </p>
          <ul className="foot-icons">
            {s.instagram ? <li><a href={s.instagram} target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg></a></li> : null}
            {s.linkedin ? <li><a href={s.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v11M4 4.5v.5M9 20v-11M9 13.5a4.5 4.5 0 0 1 9 0V20" /></svg></a></li> : null}
            {s.email ? <li><a href={`mailto:${s.email}`} aria-label={`E-posta: ${s.email}`}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6 8.5 7 8.5-7" /></svg></a></li> : null}
          </ul>
          <p className="foot-copy">© <Year /> Tüm hakları saklıdır.</p>
        </div>
      </footer>
      {/* WhatsApp düğmesi kaldırıldı (geri açmak için yorum satırını kaldırın): <WhatsAppFloat number={s.whatsapp} /> */}
    </div>
  );
}

// Yıl, günde bir yenilenir (tam statik sayfayla uyumlu)
async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
