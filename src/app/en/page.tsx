import { getSettings } from "@/lib/data";
import { paragraphs } from "@/lib/format";
import { Portrait } from "@/components/Portrait";
import { Manifesto, ProjectGrid } from "@/components/Projects";

export default async function EnglishHome() {
  const s = await getSettings();
  const en = s.en;
  const projects = s.projects
    .filter((p) => p.title && !p.education)
    .map((p) => ({ ...p, tagline: en.projectTaglines[p.title] ?? p.tagline, award: p.award ? en.awards[p.award] ?? p.award : "", text: "" }));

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
        <Portrait src={s.portrait} alt={s.name} note="Teacher of the Year 2025" priority />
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
