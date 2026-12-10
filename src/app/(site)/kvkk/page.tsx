import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import { paragraphs } from "@/lib/format";

export const metadata: Metadata = {
  alternates: { canonical: "/kvkk" }, title: "KVKK Aydınlatma Metni" };

export default async function Page() {
  const s = await getSettings();
  return (
    <article className="article">
      <h1>KVKK Aydınlatma Metni</h1>
      <div className="prose" style={{ marginTop: 28, fontSize: 18 }}>
        {paragraphs(s.kvkk).map((p, i) => {
          const [first, ...rest] = p.split("\n");
          return rest.length ? (
            <p key={i}><b>{first}</b><br />{rest.join(" ")}</p>
          ) : (
            <p key={i}>{p}</p>
          );
        })}
      </div>
    </article>
  );
}
