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
            </div>
            <h3>{p.title}</h3>
            {p.tagline ? <p className="project-tag">{p.tagline}</p> : null}
            {detailed && p.text ? <p className="project-text">{p.text}</p> : null}
          </>
        );
        return (
          <li key={p.title} className="project">
            <Link href={`/projeler/${slugify(p.title)}`} className="project-link">{inner}</Link>
          </li>
        );
      })}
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
