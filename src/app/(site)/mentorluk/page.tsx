import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getPrograms, getSettings, mentorshipOpen } from "@/lib/data";

export const metadata: Metadata = {
  title: "Mentörlük",
  description: "Programlar: kimler için, nasıl ilerler, ne kadar sürer.",
};

export default async function Page() {
  const [s, programs] = await Promise.all([getSettings(), getPrograms()]);
  if (!mentorshipOpen(s)) redirect("/hakkimda");
  return (
    <>
      <header className="page-head">
        <h1 className="h-page">Mentörlük</h1>
        <p className="lede">{s.mentorship.text}</p>
      </header>

      {programs.length ? (
        <section className="wrap" aria-label="Programlar">
          <ul className="programs">
            {programs.map((p) => (
              <li key={p.id}>
                <Link className="program" href={`/mentorluk/${p.slug}`}>
                  <h3>{p.title}</h3>
                  <dl>
                    {p.for_whom ? <div><dt>Kimler için</dt><dd>{p.for_whom}</dd></div> : null}
                    {p.how ? <div><dt>Nasıl</dt><dd>{p.how}</dd></div> : null}
                    {p.duration ? <div><dt>Süre</dt><dd>{p.duration}</dd></div> : null}
                  </dl>
                  <span className="more">Ayrıntılar</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="sec split" aria-labelledby="surec">
        <h2 id="surec" className="h-sec">{s.mentorship.title}</h2>
        <ol className="steps">
          {s.mentorship.steps.map((st) => (
            <li key={st.title}><div><b>{st.title}</b><span>{st.text}</span></div></li>
          ))}
        </ol>
      </section>

      <section className="band">
        <div className="band-inner">
          <h2 className="h-sec">{s.apply.title}</h2>
          <p>{s.apply.text}</p>
          <div><Link className="btn btn-main" href="/basvur">Başvuru yap</Link></div>
        </div>
      </section>
    </>
  );
}
