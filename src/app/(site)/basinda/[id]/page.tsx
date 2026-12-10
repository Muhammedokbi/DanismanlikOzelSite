import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getAboutItems } from "@/lib/data";

function outlet(title: string) {
  const i = title.indexOf(":");
  return i > 0 && i < 40 ? { source: title.slice(0, i).trim(), headline: title.slice(i + 1).trim() } : { source: "", headline: title };
}

export async function generateStaticParams() {
  const items = (await getAboutItems()).filter((i) => i.kind === "press");
  return items.length ? items.map((i) => ({ id: i.id })) : [{ id: "__yok__" }];
}

export async function generateMetadata({ params }: PageProps<"/basinda/[id]">): Promise<Metadata> {
  const { id } = await params;
  const item = (await getAboutItems()).find((i) => i.id === id && i.kind === "press");
  if (!item) return { title: "Bulunamadı" };
  const { source, headline } = outlet(item.title);
  const description = item.detail || `${source ? source + ": " : ""}${headline}. Müzeyyen Merve Bakangöz ve öğrencileri hakkında basında çıkan haber.`;
  return { title: headline, description: description.slice(0, 160), alternates: { canonical: `/basinda/${id}` } };
}

export default function Page({ params }: PageProps<"/basinda/[id]">) {
  return (
    <Suspense fallback={<div className="article" />}>
      <Detail params={params} />
    </Suspense>
  );
}

async function Detail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const items = await getAboutItems();
  const item = items.find((i) => i.id === id && i.kind === "press");
  if (!item) notFound();
  const { source, headline } = outlet(item.title);
  const others = items.filter((i) => i.kind === "press" && i.id !== id).slice(0, 4);
  return (
    <article className="article">
      <Link className="back" href="/hakkimda#basin">Basında</Link>
      <p className="meta">{item.year ? <span className="hand">{item.year}</span> : null}{source ? <span className="chip">{source}</span> : null}</p>
      <h1>{headline}</h1>
      {item.detail ? <div className="prose" style={{ marginTop: 24 }}><p>{item.detail}</p></div> : null}
      {item.url ? (
        <div className="share"><a className="btn btn-main" href={item.url} target="_blank" rel="noopener">Habere git</a></div>
      ) : null}
      {others.length ? (
        <section style={{ marginTop: 48 }} aria-labelledby="diger">
          <h2 id="diger" className="hand" style={{ fontSize: 28 }}>Diğer haberler</h2>
          <ul className="press">{others.map((o) => <li key={o.id}><Link href={`/basinda/${o.id}`}>{outlet(o.title).headline}</Link></li>)}</ul>
        </section>
      ) : null}
    </article>
  );
}
