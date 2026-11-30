"use client";
import { useMemo, useState } from "react";
import type { Achievement } from "@/lib/types";
import { AchievementCard } from "./AchievementCard";

export function AchievementWall({ items }: { items: Achievement[] }) {
  const cats = useMemo(() => Array.from(new Set(items.map((i) => i.category))), [items]);
  const [cat, setCat] = useState<string | null>(null);
  const shown = cat ? items.filter((i) => i.category === cat) : items;

  return (
    <>
      {cats.length > 1 ? (
        <nav className="filters" aria-label="Kategori filtresi">
          <a href="#" aria-current={cat === null} onClick={(e) => { e.preventDefault(); setCat(null); }}>Tümü</a>
          {cats.map((c) => (
            <a key={c} href="#" aria-current={cat === c} onClick={(e) => { e.preventDefault(); setCat(c); }}>{c}</a>
          ))}
        </nav>
      ) : null}
      <div className="wrap">
        <ul className="grid" aria-live="polite">
          {shown.map((a, i) => <li key={a.id}><AchievementCard a={a} priority={i < 2} /></li>)}
        </ul>
      </div>
    </>
  );
}
