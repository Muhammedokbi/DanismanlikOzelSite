import Image from "next/image";
import Link from "next/link";
import { shortDate } from "@/lib/format";
import type { Achievement } from "@/lib/types";

export function AchievementCard({ a, priority }: { a: Achievement; priority?: boolean }) {
  return (
    <article className="card">
      <Link href={`/basarilar/${a.slug}`} className="card-link">
        {a.image_url ? (
          <div className="card-photo">
            <Image src={a.image_url} alt="" fill sizes="(min-width: 900px) 33vw, (min-width: 600px) 50vw, 100vw" priority={priority} />
          </div>
        ) : null}
        <div className="card-body">
          <p className="card-meta">
            <span className="hand">{shortDate(a.happened_on)}</span>
            <span className="chip">{a.category}</span>
          </p>
          <h3>{a.title}</h3>
          {a.student ? <p className="card-student">{a.student}</p> : null}
        </div>
      </Link>
    </article>
  );
}
