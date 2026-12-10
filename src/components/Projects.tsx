import Image from "next/image";
import Link from "next/link";
import { slugify } from "@/lib/format";
import type { ProjectItem } from "@/lib/types";

export function ProjectGrid({ items, detailed }: { items: ProjectItem[]; detailed?: boolean }) {
  const list = items.filter((p) => p.title);
  return (
    <ul className="projects">
      {list.map((p) => {
        const inner = (
          <>
            <div className={`project-photo ${p.image ? "" : "is-empty"}`}>
              {p.image ? (
                <Image src={p.image} alt="" fill sizes="(min-width: 1000px) 33vw, (min-width: 600px) 50vw, 100vw" />
              ) : (
                <span className="project-mark" aria-hidden="true"><b>{p.title.charAt(0)}</b><i>{p.title}</i></span>
              )}
              {p.award ? <Award text={p.award} /> : null}
            </div>
            <h3>{p.title}</h3>
            {p.tagline ? <p className="project-tag">{p.tagline}</p> : null}
            {p.tags.length ? <Tags tags={p.tags} /> : null}
            {detailed && p.text ? <p className="project-text">{p.text.split("\n")[0]}</p> : null}
            {detailed ? <span className="project-more">Devamını oku</span> : null}
          </>
        );
        return (
          <li key={p.title} className={p.award ? "project has-award" : "project"}>
            <Link href={`/projeler/${p.slug ?? slugify(p.title)}`} className="project-link">{inner}</Link>
          </li>
        );
      })}
    </ul>
  );
}

// Parlak başarı rozeti
export function Award({ text, large }: { text: string; large?: boolean }) {
  return (
    <span className={`award ${large ? "award-lg" : ""}`}>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="m12 2 2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 16.9l-6.1 3.5 1.5-6.8L2.2 9l6.9-.7z" /></svg>
      <span className="sr-only">Başarı: </span>{text}
    </span>
  );
}

export function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="tags" aria-label="Etiketler">
      {tags.filter(Boolean).map((t) => <li key={t}>#{t}</li>)}
    </ul>
  );
}

export function Manifesto({ title, lines, closing }: { title: string; lines: string[]; closing: string }) {
  return (
    <section className="manifesto" aria-labelledby="manifesto">
      <div className="manifesto-inner">
        <h2 id="manifesto">{title}</h2>
        <div className="manifesto-lines">
          {lines.filter(Boolean).map((l, i) => <p key={i}>{l}</p>)}
        </div>
        {closing ? <p className="manifesto-close">{closing}</p> : null}
      </div>
    </section>
  );
}
