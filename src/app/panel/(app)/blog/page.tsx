import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { shortDate } from "@/lib/format";
import type { Post } from "@/lib/types";
import { Flash } from "../ui";

export const metadata: Metadata = { title: "Blog" };

export default async function Page({ searchParams }: PageProps<"/panel/blog">) {
  const { supabase } = await requireAdmin();
  const [{ data }, sp] = await Promise.all([supabase.from("posts").select("*").order("published_on", { ascending: false }), searchParams]);
  const items = (data ?? []) as Post[];
  return (
    <div className="pn-page">
      {sp.kaydedildi ? <Flash text="Kaydedildi." /> : null}
      <header className="pn-head pn-head-row">
        <h1>Blog</h1>
        <Link className="pn-btn pn-btn-main" href="/panel/blog/yeni">+ Yaz</Link>
      </header>
      {items.length ? (
        <ul className="pn-items">
          {items.map((p) => (
            <li key={p.id} className={p.published ? "" : "is-off"}>
              <Link href={`/panel/blog/${p.id}`} className="pn-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {p.image_url ? <img src={p.image_url} alt="" /> : <span className="pn-item-ph" />}
                <span className="pn-grow"><b>{p.title}</b><small>{shortDate(p.published_on)}{p.published ? "" : " · gizli"}</small></span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="pn-card pn-empty-card"><p>Henüz yazı yok.</p><Link className="pn-btn pn-btn-main" href="/panel/blog/yeni">İlk yazıyı ekle</Link></div>
      )}
    </div>
  );
}
