import { getSettings } from "@/lib/data";
import { paragraphs, slugify } from "@/lib/format";
import { Portrait } from "@/components/Portrait";
import { Manifesto, ProjectGrid } from "@/components/Projects";

export default async function EnglishHome() {
  const s = await getSettings();
  const en = s.en;
  const projects = s.projects
    .filter((p) => p.title && !p.education)
    .map((p) => ({ ...p, slug: slugify(p.title), title: en.projectTitles?.[p.title] ?? p.title, tagline: en.projectTaglines[p.title] ?? p.tagline, award: p.award ? en.awards[p.award] ?? p.award : "", tags: [], text: "" }));
  const intl = (en.internationalItems ?? []).filter((i) => i.title);

  return (
    <>
      <section className="hero">
        <div>
          <p className="hero-name"><b>{s.name}</b><span>{en.role}</span></p>
          <h1 className="hero-title">{en.heroTitle.split(" ").map((w, i) => <span key={i} style={{ ["--i" as string]: i }}>{w} </span>)}</h1>
          <p className="lede">{en.heroText}</p>
          <div className="actions">
            <a className="btn btn-main" href="#contact">Get in touch</a>
            {s.linkedin ? <a className="btn btn-alt" href={s.linkedin} target="_blank" rel="noopener">LinkedIn</a> : null}
          </div>
          <dl className="stats">
            {s.stats.filter((x) => x.value).map((x, i) => (
              <div key={x.label}><dt>{en.stats[i] ?? x.label}</dt><dd>{x.value === "Uluslararası" ? "International" : x.value}</dd></div>
            ))}
          </dl>
        </div>
        <Portrait src={s.portrait} alt={s.name} note="Teacher of the Year 2025 · Zonguldak" priority />
      </section>

      <section className="motto" aria-label={s.motto.sub}>
        <p className="motto-words" aria-hidden="true">{s.motto.sub.split(/(?<=\.)\s+/).filter(Boolean).map((w, i) => <span key={i}>{w}</span>)}</p>
        <p className="motto-line">{en.mottoLine}</p>
      </section>

      <section className="sec" id="projects" aria-labelledby="projects-h">
        <div className="sec-head"><h2 id="projects-h" className="h-sec">Selected projects</h2></div>
        <ProjectGrid items={projects} />
      </section>

      <Manifesto title={en.manifestoTitle} lines={en.manifestoLines} closing={en.manifestoClosing} />

      <section className="sec home-split" id="complementary" aria-labelledby="cp-h">
        <div>
          <p className="kicker">An original educational approach</p>
          <h2 id="cp-h" className="h-sec">Complementary Potentials</h2>
          <p className="edu-sub">Crossing the invisible boundaries in education.</p>
        </div>
        <div>
          <p className="lede">Every individual has different strengths. Rather than turning these differences into competition, education should bring them together in a shared process of creation and growth.</p>
          <p style={{ marginTop: 16, color: "var(--ink-2)" }}>The approach brings together students from science and arts centres (BİLSEM) and vocational high schools in joint projects. It is currently being developed and studied; findings will be shared as the research progresses.</p>
        </div>
      </section>

      {intl.length ? (
        <section className="sec" id="international" aria-labelledby="intl-h">
          <div className="sec-head"><h2 id="intl-h" className="h-sec">{en.internationalTitle || "International work"}</h2></div>
          <ul className="home-list">
            {intl.map((i, k) => (
              <li key={k}>
                <b>{i.title}</b>
                <span>{[i.role, i.place, i.date].filter(Boolean).join(" · ")}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="sec" id="about" aria-labelledby="about-h">
        <div className="split">
          <h2 id="about-h" className="h-sec">{en.aboutTitle}</h2>
          <div className="prose">{paragraphs(en.aboutText).map((p, i) => <p key={i}>{p}</p>)}</div>
        </div>
      </section>

      <section className="band" id="contact" aria-labelledby="contact-h">
        <div className="band-inner">
          <h2 id="contact-h" className="h-sec">{en.contactTitle}</h2>
          <p>{en.contactText}</p>
          <div className="actions">
            {s.email ? <a className="btn btn-main" href={`mailto:${s.email}`}>Email me</a> : null}
            {s.linkedin ? <a className="btn btn-alt" href={s.linkedin} target="_blank" rel="noopener">LinkedIn</a> : null}
          </div>
        </div>
      </section>
    </>
  );
}
