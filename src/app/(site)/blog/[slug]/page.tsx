import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getPost, getPosts, getSettings } from "@/lib/data";
import { ArticleJsonLd } from "@/components/JsonLd";
import { excerpt, longDate, paragraphs } from "@/lib/format";

export async function generateStaticParams() {
  const items = await getPosts();
  return items.length ? items.map((p) => ({ slug: p.slug })) : [{ slug: "__yok__" }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) return { title: "Bulunamadı" };
  const description = excerpt(p.excerpt || p.body, 160);
  return { title: p.title, description, openGraph: { title: p.title, description, type: "article", images: p.image_url ? [p.image_url] : ["/opengraph-image"] }, alternates: { canonical: `/blog/${slug}` } };
}

export default function Page({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<div className="article" />}>
      <Detail params={params} />
    </Suspense>
  );
}

async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p, s] = await Promise.all([getPost(slug), getSettings()]);
  if (!p) notFound();
  return (
    <article className="article">
      <ArticleJsonLd title={p.title} description={excerpt(p.excerpt || p.body, 160)} date={p.published_on} image={p.image_url} path={`/blog/${slug}`} author={s.name} />
      <Link className="back" href="/blog">Yazılar</Link>
      <h1>{p.title}</h1>
      <p className="meta"><span className="hand">{longDate(p.published_on)}</span></p>
      {p.image_url ? <div className="cover"><Image src={p.image_url} alt="" fill sizes="(min-width: 800px) 760px, 100vw" priority /></div> : null}
      <div className="prose">{paragraphs(p.body).map((t, i) => <p key={i}>{t}</p>)}</div>
    </article>
  );
}
