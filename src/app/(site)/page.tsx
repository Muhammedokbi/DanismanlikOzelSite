import type { Metadata } from "next";
import Link from "next/link";
import { getAchievements, getApprovedComments, getPosts, getPrograms, getSettings, mentorshipOpen } from "@/lib/data";
import { shortDate, excerpt } from "@/lib/format";
import { Portrait } from "@/components/Portrait";
import { AchievementCard } from "@/components/AchievementCard";
import { Manifesto, ProjectGrid } from "@/components/Projects";
import { PersonJsonLd } from "@/components/JsonLd";
import { Testimonials } from "@/components/Testimonials";
import type { HomeSectionKey, Settings } from "@/lib/types";

export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { tr: "/", en: "/en", "x-default": "/" } },
};

export default async function Home() {
  const s = await getSettings();
  const sections = s.home.filter((h) => h.visible);

  return (
    <>
      <PersonJsonLd s={s} />
      <section className="hero">
        <div>
          <p className="hero-name"><b>{s.name}</b><span>{s.role}</span></p>
          <h1 className="hero-title">{s.hero.title.split(" ").map((w, i) => <span key={i} style={{ ["--i" as string]: i }}>{w} </span>)}</h1>
          <p className="lede">{s.hero.text}</p>
          <div className="actions">
            {/* Başvuru şimdilik kapalı (geri açmak için yorum satırını kaldırın):
            <Link className="btn btn-main" href="/basvur">Başvuru yap</Link> */}
            <Link className="btn btn-main" href="/hakkimda#iletisim">İletişim kur</Link>
          </div>
          {s.stats.length ? (
            <dl className="stats">
              {s.stats.filter((x) => x.value).map((x) => (
                <div key={x.label}><dt>{x.label}</dt><dd>{x.value}</dd></div>
              ))}
            </dl>
          ) : null}
        </div>
        <Portrait src={s.portrait} alt={s.name} note={s.hero.note} priority />
      </section>

      {sections.map((sec) => (
        <Section key={sec.key} k={sec.key} s={s} />
      ))}
    </>
  );
}

async function Section({ k, s }: { k: HomeSectionKey; s: Settings }) {
  switch (k) {
    case "motto": {
      const words = s.motto.words.split(/(?<=\.)\s+/).filter(Boolean);
      return (
        <section className="motto" aria-label={s.motto.words}>
          <p className="motto-words" aria-hidden="true">{words.map((w, i) => <span key={i}>{w}</span>)}</p>
          {s.motto.sub ? <p className="motto-sub">{s.motto.sub}</p> : null}
          {s.motto.line ? <p className="motto-line">{s.motto.line}</p> : null}
        </section>
      );
    }
    case "testimonials": {
      const approved = await getApprovedComments();
      return <Testimonials items={[...s.testimonials, ...approved]} />;
    }
    case "projects":
      if (!s.projects.some((p) => p.title)) return null;
      return (
        <section className="sec" aria-labelledby="projeler">
          <div className="sec-head">
            <h2 id="projeler" className="h-sec">Öne çıkan projeler</h2>
            <Link href="/projeler">Tümü</Link>
          </div>
          <ProjectGrid items={s.projects.filter((p) => !p.education).slice(0, 6)} />
        </section>
      );
    case "manifesto":
      return <Manifesto {...s.manifesto} />;
    case "parents":
      return (
        <section className="notebook" aria-labelledby="veliler">
          <h2 id="veliler">{s.parents.title}</h2>
          <ul className="facts">
            {s.parents.items.map((i) => (
              <li key={i.q}><b>{i.q}</b><span>{i.a}</span></li>
            ))}
          </ul>
        </section>
      );
    case "achievements": {
      const items = await getAchievements(6);
      if (!items.length) return null;
      return (
        <section className="sec" aria-labelledby="basarilar">
          <div className="sec-head">
            <h2 id="basarilar" className="h-sec">Son başarılar</h2>
            <Link href="/basarilar">Tümünü gör</Link>
          </div>
          <ul className="grid">
            {items.map((a) => <li key={a.id}><AchievementCard a={a} /></li>)}
          </ul>
        </section>
      );
    }
    case "programs": {
      if (!mentorshipOpen(s)) return null;
      const programs = await getPrograms();
      return (
        <section className="band" aria-labelledby="mentorluk">
          <div className="band-inner split">
            <div>
              <h2 id="mentorluk" className="h-sec">{s.mentorship.title}</h2>
              <p style={{ marginTop: 16 }}>{s.mentorship.text}</p>
              {programs.length ? <p style={{ marginTop: 20 }}><Link className="btn btn-alt" href="/mentorluk">Programları gör</Link></p> : null}
            </div>
            <ol className="steps">
              {s.mentorship.steps.map((st) => (
                <li key={st.title}><div><b>{st.title}</b><span>{st.text}</span></div></li>
              ))}
            </ol>
          </div>
        </section>
      );
    }
    case "posts": {
      const posts = await getPosts(4);
      if (!posts.length) return null;
      return (
        <section className="sec" aria-labelledby="blog">
          <div className="sec-head">
            <h2 id="blog" className="h-sec">Yazılar</h2>
            <Link href="/blog">Tümü</Link>
          </div>
          <ul className="rows">
            {posts.map((p) => (
              <li key={p.id}>
                <Link className="row" href={`/blog/${p.slug}`}>
                  <time dateTime={p.published_on}>{shortDate(p.published_on)}</time>
                  <div><h3>{p.title}</h3>{p.excerpt ? <p>{excerpt(p.excerpt, 110)}</p> : null}</div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      );
    }
    case "apply":
      // Başvuru çağrısı şimdilik kapalı. Geri açmak için aşağıdaki yorum satırlarını kaldırın.
      return null;
    // return (
    //   <section className="sec" aria-labelledby="basvur">
    //     <h2 id="basvur" className="h-sec">{s.apply.title}</h2>
    //     <p className="lede" style={{ marginTop: 14 }}>{s.apply.text}</p>
    //     <div className="actions" style={{ marginTop: 24 }}>
    //       <Link className="btn btn-main" href="/basvur">Başvuru yap</Link>
    //     </div>
    //   </section>
    // );
  }
}
