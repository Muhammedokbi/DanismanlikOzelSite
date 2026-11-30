import type { Metadata } from "next";
import Link from "next/link";
import { after } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/data";
import { getInstagramStatus, syncInstagramIfStale } from "@/lib/instagram";
import type { Application, SocialPost } from "@/lib/types";
import { PushToggle } from "./PushToggle";

export const metadata: Metadata = { title: "Özet" };

export default async function Dashboard() {
  const { supabase } = await requireAdmin();
  const [apps, monthApps, social, ach, ig] = await Promise.all([
    supabase.from("applications").select("*").order("created_at", { ascending: false }).limit(4),
    supabase.from("applications").select("id", { count: "exact", head: true }).gte("created_at", new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString()),
    supabase.from("social_posts").select("*").eq("status", "new").order("posted_at", { ascending: false }).limit(4),
    getSettings().then((s) => ({ count: s.projects.filter((p) => p.title).length })),
    getInstagramStatus().catch(() => null),
  ]);
  const newApps = ((apps.data ?? []) as Application[]).filter((a) => a.status === "new").length;
  const inbox = (social.data ?? []) as SocialPost[];

  // Instagram son 3 saatte çekilmediyse arka planda çek
  if (ig) after(syncInstagramIfStale);

  return (
    <div className="pn-page">
      <header className="pn-head">
        <p className="pn-hand">Merhaba Merve</p>
        <h1>Bugün ne ekleyelim?</h1>
      </header>

      <Link href="/panel/ayarlar?sekme=projeler&yeni=1" className="pn-hero-action">
        <span className="pn-plus" aria-hidden="true">+</span>
        <span>
          <b>Proje / başarı ekle</b>
          <small>Fotoğraf, başlık, rozet, kaydet. 1 dakika.</small>
        </span>
      </Link>

      <PushToggle />

      <ul className="pn-stats">
        <li><Link href="/panel/basvurular"><b>{newApps}</b><span>yeni başvuru</span></Link></li>
        <li><Link href="/panel/sosyal"><b>{inbox.length}</b><span>gelen gönderi</span></Link></li>
        <li><Link href="/panel/ayarlar?sekme=projeler"><b>{ach.count ?? "—"}</b><span>projeler</span></Link></li>
      </ul>

      <section className="pn-card">
        <div className="pn-card-head">
          <h2>İstatistik</h2>
        </div>
        <p className="pn-muted">Bu ay <b>{monthApps.count ?? 0}</b> başvuru geldi. Ziyaretçi sayıları, hangi sayfaların okunduğu ve hangi ülkeden gelindiği:</p>
        <a className="pn-btn pn-btn-soft" href="https://vercel.com/focus-5b15/muzeyyenmerve/analytics" target="_blank" rel="noopener">Ziyaret istatistiklerini aç</a>
      </section>

      <section className="pn-card">
        <div className="pn-card-head">
          <h2>Son başvurular</h2>
          <Link href="/panel/basvurular">Tümü</Link>
        </div>
        {apps.data?.length ? (
          <ul className="pn-list">
            {(apps.data as Application[]).map((a) => (
              <li key={a.id}>
                <Link href="/panel/basvurular" className="pn-list-row">
                  <span className={`pn-status s-${a.status}`} aria-label={a.status === "new" ? "Yeni" : a.status === "contacted" ? "Arandı" : "Tamamlandı"} />
                  <span className="pn-grow"><b>{a.student_name}</b><small>{a.parent_name} · {a.grade ?? "sınıf yok"}</small></span>
                  <small>{new Date(a.created_at).toLocaleDateString("tr-TR", { day: "numeric", month: "short" })}</small>
                </Link>
              </li>
            ))}
          </ul>
        ) : <p className="pn-empty">Henüz başvuru yok. Başvuru formu sitede yayında.</p>}
      </section>

      <section className="pn-card">
        <div className="pn-card-head">
          <h2>Gelen gönderiler</h2>
          <Link href="/panel/sosyal">Tümü</Link>
        </div>
        {inbox.length ? (
          <ul className="pn-thumbs">
            {inbox.map((p) => (
              <li key={p.id}>
                <Link href="/panel/sosyal">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {p.image_url ? <img src={p.image_url} alt="" /> : <span className="pn-thumb-empty">{p.source}</span>}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="pn-empty">
            {ig ? "Yeni gönderi yok." : <>Instagram bağlı değil. <Link href="/panel/sosyal">Bağla</Link></>}
          </p>
        )}
      </section>
    </div>
  );
}
