"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { extraLinks as extra, Icon, mainLinks as main } from "./nav-data";

function isActive(path: string, href: string) {
  return href === "/panel" ? path === "/panel" : path.startsWith(href);
}

export function PanelNav({ badges, signOut }: { badges: Record<string, number>; signOut: ReactNode }) {
  const path = usePathname();
  const extraActive = extra.some((e) => isActive(path, e.href)) || path.startsWith("/panel/daha");
  return (
    <>
      <aside className="pn-side">
        <Link href="/panel" className="pn-logo">Panel</Link>
        <nav aria-label="Panel menüsü">
          {[...main, ...extra].map((l) => (
            <Link key={l.href} href={l.href} aria-current={isActive(path, l.href) ? "page" : undefined}>
              <Icon name={l.icon} /> <span>{l.label}</span>
              {badges[l.href] ? <em className="pn-badge">{badges[l.href]}</em> : null}
            </Link>
          ))}
        </nav>
        <div className="pn-side-foot">
          <a href="/" target="_blank" rel="noopener">Siteyi aç</a>
          {signOut}
        </div>
      </aside>
      <nav className="pn-tabs" aria-label="Panel menüsü">
        {main.map((l) => (
          <Link key={l.href} href={l.href} aria-current={isActive(path, l.href) ? "page" : undefined}>
            <span className="pn-tab-ic"><Icon name={l.icon} />{badges[l.href] ? <em className="pn-dot">{badges[l.href]}</em> : null}</span>
            <span>{l.label}</span>
          </Link>
        ))}
        <Link href="/panel/daha" aria-current={extraActive ? "page" : undefined}>
          <span className="pn-tab-ic"><Icon name="more" /></span>
          <span>Daha</span>
        </Link>
      </nav>
    </>
  );
}

