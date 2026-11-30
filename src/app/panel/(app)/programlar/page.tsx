import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import type { Program } from "@/lib/types";
import { Flash } from "../ui";

export const metadata: Metadata = { title: "Programlar" };

export default async function Page({ searchParams }: PageProps<"/panel/programlar">) {
  const { supabase } = await requireAdmin();
  const [{ data }, sp] = await Promise.all([supabase.from("programs").select("*").order("sort").order("created_at"), searchParams]);
  const items = (data ?? []) as Program[];
  return (
    <div className="pn-page">
      {sp.kaydedildi ? <Flash text="Kaydedildi." /> : null}
      <header className="pn-head pn-head-row">
        <h1>Programlar</h1>
        <Link className="pn-btn pn-btn-main" href="/panel/programlar/yeni">+ Ekle</Link>
      </header>
      {items.length ? (
        <ul className="pn-items">
          {items.map((p) => (
            <li key={p.id} className={p.published ? "" : "is-off"}>
              <Link href={`/panel/programlar/${p.id}`} className="pn-item">
                <span className="pn-grow"><b>{p.title}</b><small>{[p.for_whom, p.duration].filter(Boolean).join(" · ") || "Ayrıntı yok"}{p.published ? "" : " · gizli"}</small></span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="pn-card pn-empty-card">
          <p>Henüz program yok. Mentörlük sayfasında sadece süreç adımları görünüyor.</p>
          <Link className="pn-btn pn-btn-main" href="/panel/programlar/yeni">İlk programı ekle</Link>
        </div>
      )}
    </div>
  );
}
