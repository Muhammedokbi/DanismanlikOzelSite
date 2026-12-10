"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Item = { href: string; label: string };

export function MobileMenu({ items }: { items: Item[] }) {
  const pathname = usePathname();
  // Menü açıldığı sayfaya bağlı; başka sayfaya geçince kendiliğinden kapanır.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) => setOpenAt((typeof v === "function" ? v(open) : v) ? pathname : null);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenAt(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button className="menu-btn" aria-expanded={open} aria-controls="mobil-menu" onClick={() => setOpen((o) => !o)}>
        {open ? "Kapat" : "Menü"}
      </button>
      <div id="mobil-menu" className="sheet" data-open={open} hidden={!open}>
        <nav aria-label="Mobil menü">
          <Link href="/" onClick={() => setOpenAt(null)}>Ana sayfa</Link>
          {items.map((i) => (
            <Link key={i.href} href={i.href} onClick={() => setOpenAt(null)} aria-current={pathname.startsWith(i.href) ? "page" : undefined}>
              {i.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
