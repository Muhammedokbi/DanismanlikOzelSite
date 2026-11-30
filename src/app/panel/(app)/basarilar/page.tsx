import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { shortDate } from "@/lib/format";
import type { Achievement } from "@/lib/types";
import { toggleAchievement } from "../actions";
import { ActionButton, Flash } from "../ui";

export const metadata: Metadata = { title: "Başarılar" };

export default async function Page({ searchParams }: PageProps<"/panel/basarilar">) {
  const { supabase } = await requireAdmin();
  const [{ data }, sp] = await Promise.all([
    supabase.from("achievements").select("*").order("happened_on", { ascending: false }),
    searchParams,
  ]);
  const items = (data ?? []) as Achievement[];

  return (
    <div className="pn-page">
      {sp.kaydedildi ? <Flash text="Kaydedildi. Site güncellendi." /> : null}
      <header className="pn-head pn-head-row">
        <h1>Başarılar</h1>
        <Link className="pn-btn pn-btn-main" href="/panel/basarilar/yeni">+ Ekle</Link>
      </header>
      {items.length ? (
        <ul className="pn-items">
          {items.map((a) => (
            <li key={a.id} className={a.published ? "" : "is-off"}>
              <Link href={`/panel/basarilar/${a.id}`} className="pn-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {a.image_url ? <img src={a.image_url} alt="" /> : <span className="pn-item-ph" />}
                <span className="pn-grow">
                  <b>{a.title}</b>
                  <small>{shortDate(a.happened_on)} · {a.category}{a.published ? "" : " · gizli"}</small>
                </span>
              </Link>
              <ActionButton action={toggleAchievement.bind(null, a.id, !a.published)} className="pn-btn pn-btn-soft pn-btn-sm">
                {a.published ? "Gizle" : "Yayınla"}
              </ActionButton>
            </li>
          ))}
        </ul>
      ) : (
        <div className="pn-card pn-empty-card">
          <p>Başarı Duvarı boş.</p>
          <Link className="pn-btn pn-btn-main" href="/panel/basarilar/yeni">İlk başarıyı ekle</Link>
        </div>
      )}
    </div>
  );
}
