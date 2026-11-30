import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { aiEnabled } from "@/lib/ai";
import { approveNews, deleteNews, rejectNews, restoreNews } from "../actions";
import { ActionButton } from "../ui";
import { ScanButton } from "./ScanButton";

export const metadata: Metadata = { title: "Haber önerileri" };
export const maxDuration = 300;

type News = { id: string; title: string; summary: string | null; url: string; source: string | null; image_url: string | null; published_on: string | null; status: "pending" | "approved" | "rejected"; created_at: string };

export default async function Page() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("news_suggestions").select("*").order("created_at", { ascending: false }).limit(100);
  const items = (data ?? []) as News[];
  const pending = items.filter((n) => n.status === "pending");
  const archive = items.filter((n) => n.status === "rejected");
  const done = items.filter((n) => n.status === "approved");

  return (
    <div className="pn-page">
      <header className="pn-head">
        <h1>Haber önerileri</h1>
        <p className="pn-sub">Yapay zekâ her sabah internette senden söz eden yeni haberleri arar ve buraya getirir. Onaylamadığın hiçbir şey sitede yayınlanmaz.</p>
      </header>
      {error ? <p className="pn-alert">Haber tablosu henüz kurulmamış. 002_yorum_haber.sql dosyasını Supabase&apos;de çalıştır.</p> : null}

      <section className="pn-card">
        <div className="pn-card-head"><h2>Tarama</h2>{aiEnabled() ? <span className="pn-pill s-done">Açık</span> : <span className="pn-pill">Anahtar bekleniyor</span>}</div>
        {aiEnabled() ? <ScanButton /> : <p className="pn-muted">Yapay zekâ anahtarı eklenince tarama her sabah kendiliğinden çalışır.</p>}
      </section>

      <section className="pn-card">
        <div className="pn-card-head"><h2>Onay bekleyen</h2><span className="pn-pill s-new">{pending.length}</span></div>
        {pending.length ? (
          <ul className="pn-feed">
            {pending.map((n) => (
              <li key={n.id} className="pn-card pn-post">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {n.image_url ? <img src={n.image_url} alt="" loading="lazy" /> : null}
                <div className="pn-post-body">
                  <div className="pn-card-head"><span className="pn-pill">{n.source ?? "Web"}</span>{n.published_on ? <small>{new Date(n.published_on).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}</small> : null}</div>
                  <b>{n.title}</b>
                  {n.summary ? <p className="pn-caption">{n.summary}</p> : null}
                  <div className="pn-row pn-wrap">
                    <ActionButton className="pn-btn pn-btn-main pn-btn-sm" action={approveNews.bind(null, n.id, "press")}>Basına ekle</ActionButton>
                    <ActionButton className="pn-btn pn-btn-soft pn-btn-sm" action={approveNews.bind(null, n.id, "project")}>Projelere ekle</ActionButton>
                    <ActionButton className="pn-btn pn-btn-ghost pn-btn-sm" action={rejectNews.bind(null, n.id)}>Arşive at</ActionButton>
                    <a className="pn-btn pn-btn-ghost pn-btn-sm" href={n.url} target="_blank" rel="noopener">Haberi aç</a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : <p className="pn-empty">Bekleyen haber yok.</p>}
      </section>

      {archive.length || done.length ? (
        <section className="pn-card">
          <div className="pn-card-head"><h2>Arşiv</h2></div>
          <ul className="pn-list">
            {[...archive, ...done].map((n) => (
              <li key={n.id} className="pn-list-row">
                <span className="pn-grow"><b>{n.title}</b><small>{n.status === "approved" ? "Eklendi" : "Arşivde"} · {n.source ?? "Web"}</small></span>
                {n.status === "rejected" ? <ActionButton className="pn-btn pn-btn-soft pn-btn-sm" action={restoreNews.bind(null, n.id)}>Geri al</ActionButton> : null}
                <ActionButton className="pn-btn pn-btn-ghost pn-btn-sm" confirm="Kalıcı olarak silinsin mi?" action={deleteNews.bind(null, n.id)}>Sil</ActionButton>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
