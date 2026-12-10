import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { getProgram, getPrograms, getSettings, mentorshipOpen } from "@/lib/data";
import { excerpt, paragraphs } from "@/lib/format";

export async function generateStaticParams() {
  const items = await getPrograms();
  return items.length ? items.map((p) => ({ slug: p.slug })) : [{ slug: "__yok__" }];
}

export async function generateMetadata({ params }: PageProps<"/mentorluk/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProgram(slug);
  if (!p) return { title: "Bulunamadı" };
  const description = excerpt(p.summary || p.body, 160);
  return { title: p.title, description, openGraph: { title: p.title, description, images: p.image_url ? [p.image_url] : undefined } };
}

export default function Page({ params }: PageProps<"/mentorluk/[slug]">) {
  return (
    <Suspense fallback={<div className="article" />}>
      <Detail params={params} />
    </Suspense>
  );
}

async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!mentorshipOpen(await getSettings())) redirect("/hakkimda");
  const p = await getProgram(slug);
  if (!p) notFound();
  return (
    <article className="article">
      <Link className="back" href="/mentorluk">Mentörlük</Link>
      <h1>{p.title}</h1>
      {p.summary ? <p className="lede" style={{ marginTop: 16 }}>{p.summary}</p> : null}
      <dl className="program" style={{ margin: "28px 0" }}>
        {p.for_whom ? <div><dt>Kimler için</dt><dd>{p.for_whom}</dd></div> : null}
        {p.how ? <div><dt>Nasıl</dt><dd>{p.how}</dd></div> : null}
        {p.duration ? <div><dt>Ne kadar sürer</dt><dd>{p.duration}</dd></div> : null}
      </dl>
      {p.image_url ? <div className="cover"><Image src={p.image_url} alt="" fill sizes="(min-width: 800px) 760px, 100vw" /></div> : null}
      <div className="prose">{paragraphs(p.body).map((t, i) => <p key={i}>{t}</p>)}</div>
      <div className="share"><Link className="btn btn-main" href={`/basvur?program=${encodeURIComponent(p.title)}`}>Bu programa başvur</Link></div>
    </article>
  );
}
