import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/data";
import { excerpt, shortDate } from "@/lib/format";

export const metadata: Metadata = {
  alternates: { canonical: "/blog" }, title: "Blog" };

export default async function Page() {
  const posts = await getPosts();
  return (
    <>
      <header className="page-head"><h1 className="h-page">Yazılar</h1></header>
      <div className="wrap">
        {posts.length ? (
          <ul className="rows">
            {posts.map((p) => (
              <li key={p.id}>
                <Link className="row" href={`/blog/${p.slug}`}>
                  <time dateTime={p.published_on}>{shortDate(p.published_on)}</time>
                  <div><h3>{p.title}</h3>{p.excerpt ? <p>{excerpt(p.excerpt, 120)}</p> : null}</div>
                </Link>
              </li>
            ))}
          </ul>
        ) : <p className="empty">Henüz yazı yok.</p>}
      </div>
    </>
  );
}
