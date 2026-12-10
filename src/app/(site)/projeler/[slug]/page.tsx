import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getSettings } from "@/lib/data";
import { excerpt, paragraphs, slugify } from "@/lib/format";
import { Gallery } from "@/components/Gallery";
import { Award, Tags } from "@/components/Projects";

async function findProject(slug: string) {
  const s = await getSettings();
  return s.projects.find((p) => p.title && slugify(p.title) === slug) ?? null;
}

export async function generateStaticParams() {
  const s = await getSettings();
  const list = s.projects.filter((p) => p.title).map((p) => ({ slug: slugify(p.title) }));
  return list.length ? list : [{ slug: "__yok__" }];
}

export async function generateMetadata({ params }: PageProps<"/projeler/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await findProject(slug);
  if (!p) return { title: "Bulunamadı" };
  const description = excerpt(p.tagline || p.text, 160);
  return { title: p.title, description, openGraph: { title: p.title, description, images: p.image ? [p.image] : ["/opengraph-image"] }, alternates: { canonical: `/projeler/${slug}` } };
}

export default function Page({ params }: PageProps<"/projeler/[slug]">) {
  return (
    <Suspense fallback={<div className="article" />}>
      <Detail params={params} />
    </Suspense>
  );
}

async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await findProject(slug);
  if (!p) notFound();
  // Bilgisi girilmiş alanlar gösterilir, boş olanlar gizlenir
  const facts = (
    [
      ["Projenin amacı", p.goal],
      ["Problem", p.problem],
      ["Yöntem", p.method],
      ["Teknolojik altyapı", p.tech],
      ["Rolüm", p.myRole],
      ["Öğrencilerin katkısı", p.students],
      ["Sonuçlar", p.results],
    ] as [string, string | undefined][]
  ).filter((x): x is [string, string] => !!x[1]?.trim());
  return (
    <article className="article">
      <BreadcrumbJsonLd items={[{ name: "Projeler", path: "/projeler" }, { name: p.title, path: `/projeler/${slug}` }]} />
      {p.education ? <Link className="back" href="/egitim">Eğitim ve Mentörlük</Link> : <Link className="back" href="/projeler">Projeler</Link>}
      {p.award ? <p style={{ marginBottom: 14 }}><Award text={p.award} large /></p> : null}
      <h1>{p.title}</h1>
      {p.tagline ? <p className="lede" style={{ marginTop: 14 }}>{p.tagline}</p> : null}
      {p.tags.length ? <div style={{ marginTop: 14 }}><Tags tags={p.tags} /></div> : null}
      {p.image ? (
        <div className="cover" style={{ marginTop: 28 }}><Image src={p.image} alt={p.title} fill sizes="(min-width: 800px) 760px, 100vw" priority /></div>
      ) : null}
      <div className="prose" style={{ marginTop: p.image ? 0 : 28 }}>{paragraphs(p.text).map((t, i) => <p key={i}>{t}</p>)}</div>
      {facts.length ? (
        <dl className="proj-facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{paragraphs(value).map((t, i) => <p key={i}>{t}</p>)}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {p.gallery.length ? (
        <section style={{ marginTop: 40 }} aria-label="Fotoğraflar"><Gallery items={p.gallery.map((url) => ({ url }))} /></section>
      ) : null}
      {p.url ? (
        <div className="share">
          <a className="btn btn-main" href={p.url} target="_blank" rel="noopener">Habere git</a>
        </div>
      ) : null}
    </article>
  );
}
