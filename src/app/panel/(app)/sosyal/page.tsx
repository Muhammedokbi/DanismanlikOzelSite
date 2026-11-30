import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { getInstagramStatus } from "@/lib/instagram";
import type { SocialPost } from "@/lib/types";
import { promoteToAchievement, setSocialStatus } from "../actions";
import { ActionButton } from "../ui";
import { InstagramConnect, InstagramSync, LinkedInImport } from "./SocialTools";

export const metadata: Metadata = { title: "Gelenler" };

export default async function Page() {
  const { supabase } = await requireAdmin();
  const [{ data }, ig] = await Promise.all([
    supabase.from("social_posts").select("*").neq("status", "hidden").order("posted_at", { ascending: false }).limit(60),
    getInstagramStatus().catch(() => null),
  ]);
  const posts = (data ?? []) as SocialPost[];

  return (
    <div className="pn-page">
      <header className="pn-head">
        <h1>Gelenler</h1>
        <p className="pn-sub">Instagram ve LinkedIn gönderileri buraya düşer. &quot;Başarı yap&quot; dediğiniz gönderi Başarı Duvarı&apos;nda yayınlanır.</p>
      </header>

      <section className="pn-card">
        <div className="pn-card-head"><h2>Instagram</h2>{ig ? <span className="pn-pill s-done">@{ig.username}</span> : <span className="pn-pill">Bağlı değil</span>}</div>
        {ig ? (
          <>
            <p className="pn-muted">
              Yeni gönderiler her sabah ve paneli açtığınızda kendiliğinden gelir.
              {ig.lastSync ? ` Son kontrol: ${new Date(ig.lastSync).toLocaleString("tr-TR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}.` : ""}
            </p>
            {ig.lastError ? <p className="pn-alert">{ig.lastError}</p> : null}
            <InstagramSync />
          </>
        ) : (
          <>
            <p className="pn-muted">Hesabın İşletme ya da İçerik Üretici olması gerekir. Erişim anahtarını Meta geliştirici panelinden alıp buraya yapıştırın. <Link href="/panel/daha#instagram">Nasıl alınır?</Link></p>
            <InstagramConnect />
          </>
        )}
      </section>

      <section className="pn-card">
        <div className="pn-card-head"><h2>LinkedIn</h2></div>
        <p className="pn-muted">Gönderideki &quot;Bağlantıyı kopyala&quot;ya basıp buraya yapıştırın. Fotoğraf ve başlık kendiliğinden gelir.</p>
        <LinkedInImport />
      </section>

      {posts.length ? (
        <ul className="pn-feed">
          {posts.map((p) => (
            <li key={p.id} className="pn-card pn-post">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.image_url ? <img src={p.image_url} alt="" loading="lazy" /> : null}
              <div className="pn-post-body">
                <div className="pn-card-head">
                  <span className="pn-pill">{p.source === "instagram" ? "Instagram" : "LinkedIn"}</span>
                  {p.posted_at ? <small>{new Date(p.posted_at).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}</small> : null}
                </div>
                {p.caption ? <p className="pn-caption">{p.caption}</p> : null}
                <div className="pn-row pn-wrap">
                  {p.status === "achievement" && p.achievement_id ? (
                    <Link className="pn-btn pn-btn-soft pn-btn-sm" href={`/panel/basarilar/${p.achievement_id}`}>Başarı Duvarı&apos;nda ✓</Link>
                  ) : (
                    <>
                      <ActionButton className="pn-btn pn-btn-main pn-btn-sm" action={promoteToAchievement.bind(null, p.id)}>Başarı yap</ActionButton>
                      <ActionButton className="pn-btn pn-btn-ghost pn-btn-sm" action={setSocialStatus.bind(null, p.id, "hidden")}>Gizle</ActionButton>
                    </>
                  )}
                  <a className="pn-btn pn-btn-ghost pn-btn-sm" href={p.url} target="_blank" rel="noopener">Aç</a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
