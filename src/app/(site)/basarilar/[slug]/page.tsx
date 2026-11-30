import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getAchievement, getAchievements } from "@/lib/data";
import { excerpt, longDate, paragraphs } from "@/lib/format";

export async function generateStaticParams() {
  const items = await getAchievements();
  return items.length ? items.map((a) => ({ slug: a.slug })) : [{ slug: "__yok__" }];
}

export async function generateMetadata({ params }: PageProps<"/basarilar/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = await getAchievement(slug);
  if (!a) return { title: "Bulunamadı" };
  const description = excerpt(a.summary || a.body, 160);
  return {
    title: a.title,
    description,
    alternates: { canonical: `/basarilar/${a.slug}` },
    openGraph: { title: a.title, description, type: "article", images: a.image_url ? [{ url: a.image_url, width: 1600, height: 1200 }] : undefined },
  };
}

export default function Page({ params }: PageProps<"/basarilar/[slug]">) {
  return (
    <Suspense fallback={<div className="article" />}>
      <Detail params={params} />
    </Suspense>
  );
}

async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await getAchievement(slug);
  if (!a) notFound();
  const [lead, ...rest] = paragraphs(a.body);

  return (
    <article className="article">
      <Link className="back" href="/basarilar">Başarı Duvarı</Link>
      <h1>{a.title}</h1>
      <p className="meta">
        <span className="hand">{longDate(a.happened_on)}</span>
        <span className="chip">{a.category}</span>
        {a.student ? <span style={{ fontSize: 17, color: "var(--ink-2)" }}>{a.student}</span> : null}
      </p>
      {a.image_url ? (
        <div className="cover"><Image src={a.image_url} alt={a.title} fill sizes="(min-width: 800px) 760px, 100vw" priority /></div>
      ) : null}
      <div className="prose">
        {a.summary ? <p className="lead">{a.summary}</p> : null}
        {lead ? <p>{lead}</p> : null}
        {rest.map((p, i) => <p key={i}>{p}</p>)}
      </div>
      {a.source_url ? (
        <p className="source">
          Kaynak: <a href={a.source_url} target="_blank" rel="noopener">{a.source === "linkedin" ? "LinkedIn gönderisi" : a.source === "instagram" ? "Instagram gönderisi" : "bağlantı"}</a>
        </p>
      ) : null}
      <div className="share">
        <Link className="btn btn-main" href="/basvur">Siz de başvurun</Link>
      </div>
    </article>
  );
}
