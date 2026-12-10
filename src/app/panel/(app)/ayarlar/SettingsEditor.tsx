"use client";

import { useActionState, useState } from "react";
import { saveSettings, type Result } from "../actions";
import { ImageInput, Msg, PhotoList, Submit } from "../ui";
import { GALLERY_CATEGORIES, PROJECT_CATEGORIES, type Settings } from "@/lib/types";
import { THEMES } from "@/lib/themes";

const TABS = [
  { k: "metinler", l: "Metinler" },
  { k: "projeler", l: "Projeler" },
  { k: "profil", l: "Tamamlayıcı P. ve Uluslararası" },
  { k: "manifesto", l: "Manifesto" },
  { k: "galeri", l: "Galeri" },
  { k: "yorumlar", l: "Yorumlar" },
  { k: "english", l: "English" },
  { k: "gorunum", l: "Tema ve renk" },
  { k: "menu", l: "Menü" },
  { k: "anasayfa", l: "Ana sayfa" },
  { k: "iletisim", l: "İletişim" },
  { k: "linkler", l: "Linkler" },
  { k: "kvkk", l: "KVKK" },
] as const;
type Tab = (typeof TABS)[number]["k"];

function move<T>(list: T[], i: number, d: -1 | 1): T[] {
  const j = i + d;
  if (j < 0 || j >= list.length) return list;
  const next = [...list];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}

export function SettingsEditor({ initial, tab: startTab, newProject }: { initial: Settings; tab?: string; newProject?: boolean }) {
  const [s, setS] = useState<Settings>(() => (newProject ? { ...initial, projects: [{ title: "", tagline: "", text: "", image: "", url: "", gallery: [], tags: [], award: "Yeni başarı" }, ...initial.projects] } : initial));
  const [tab, setTab] = useState<Tab>((TABS.find((t) => t.k === startTab)?.k ?? "metinler") as Tab);
  const [state, action] = useActionState<Result, FormData>(saveSettings, { ok: false });
  const up = <K extends keyof Settings>(k: K, v: Settings[K]) => setS((p) => ({ ...p, [k]: v }));

  return (
    <form action={action} className="pn-form">
      <input type="hidden" name="data" value={JSON.stringify(s)} />
      <div className="pn-tabs-inline" role="tablist">
        {TABS.map((t) => (
          <button key={t.k} type="button" role="tab" aria-selected={tab === t.k} onClick={() => setTab(t.k)}>{t.l}</button>
        ))}
      </div>

      {tab === "metinler" && (
        <>
          <fieldset className="pn-group">
            <legend>Ana sayfa girişi</legend>
            <Text label="Büyük başlık" value={s.hero.title} onChange={(v) => up("hero", { ...s.hero, title: v })} />
            <Area label="Kısa tanıtım" value={s.hero.text} onChange={(v) => up("hero", { ...s.hero, text: v })} rows={3} />
            <Text label="Fotoğraf altındaki el yazısı not" value={s.hero.note} onChange={(v) => up("hero", { ...s.hero, note: v })} />
            <ImageInput label="Portre fotoğrafı" folder="site" defaultValue={s.portrait} onChange={(u) => up("portrait", u)} />
            <Text label="Unvan (adının altında)" value={s.role} onChange={(v) => up("role", v)} />
            <Text label="Büyük slogan" value={s.motto.words} onChange={(v) => up("motto", { ...s.motto, words: v })} hint="Noktayla ayrılan kelimeler" />
            <Text label="Slogan altı (İngilizce)" value={s.motto.sub} onChange={(v) => up("motto", { ...s.motto, sub: v })} />
            <Text label="Slogan cümlesi" value={s.motto.line} onChange={(v) => up("motto", { ...s.motto, line: v })} />
            {s.stats.map((st, i) => (
              <div key={i} className="pn-2col">
                <Text label={`Rakam ${i + 1}`} value={st.value} onChange={(v) => up("stats", s.stats.map((x, j) => (j === i ? { ...x, value: v } : x)))} />
                <Text label="Açıklama" value={st.label} onChange={(v) => up("stats", s.stats.map((x, j) => (j === i ? { ...x, label: v } : x)))} />
              </div>
            ))}
          </fieldset>

          <fieldset className="pn-group">
            <legend>Veliler için kısaca</legend>
            <Text label="Başlık" value={s.parents.title} onChange={(v) => up("parents", { ...s.parents, title: v })} />
            {s.parents.items.map((it, i) => (
              <div key={i} className="pn-subcard">
                <Text label={`Soru ${i + 1}`} value={it.q} onChange={(v) => up("parents", { ...s.parents, items: s.parents.items.map((x, j) => (j === i ? { ...x, q: v } : x)) })} />
                <Text label="Cevap" value={it.a} onChange={(v) => up("parents", { ...s.parents, items: s.parents.items.map((x, j) => (j === i ? { ...x, a: v } : x)) })} />
                <button type="button" className="pn-link-btn" onClick={() => up("parents", { ...s.parents, items: s.parents.items.filter((_, j) => j !== i) })}>Kaldır</button>
              </div>
            ))}
            {s.parents.items.length < 4 ? <button type="button" className="pn-btn pn-btn-soft" onClick={() => up("parents", { ...s.parents, items: [...s.parents.items, { q: "", a: "" }] })}>+ Soru ekle</button> : null}
          </fieldset>

          <fieldset className="pn-group">
            <legend>Eğitim ve Mentörlük sayfası</legend>
            <Text label="Başlık" value={s.education.title} onChange={(v) => up("education", { ...s.education, title: v })} />
            <Area label="Giriş yazısı" value={s.education.intro} onChange={(v) => up("education", { ...s.education, intro: v })} rows={2} />
            {s.education.sections.map((st, i) => (
              <div key={i} className="pn-subcard">
                <Text label={`Bölüm ${i + 1}`} value={st.title} onChange={(v) => up("education", { ...s.education, sections: s.education.sections.map((x, j) => (j === i ? { ...x, title: v } : x)) })} />
                <Text label="Alt başlık (isteğe bağlı)" value={st.sub} onChange={(v) => up("education", { ...s.education, sections: s.education.sections.map((x, j) => (j === i ? { ...x, sub: v } : x)) })} />
                <Area label="Metin" value={st.text} onChange={(v) => up("education", { ...s.education, sections: s.education.sections.map((x, j) => (j === i ? { ...x, text: v } : x)) })} rows={4} />
                <div className="pn-row">
                  <button type="button" className="pn-link-btn" onClick={() => up("education", { ...s.education, sections: move(s.education.sections, i, -1) })}>Yukarı</button>
                  <button type="button" className="pn-link-btn" onClick={() => up("education", { ...s.education, sections: s.education.sections.filter((_, j) => j !== i) })}>Kaldır</button>
                </div>
              </div>
            ))}
            <button type="button" className="pn-btn pn-btn-soft" onClick={() => up("education", { ...s.education, sections: [...s.education.sections, { title: "", sub: "", text: "" }] })}>+ Bölüm ekle</button>
          </fieldset>

          <fieldset className="pn-group">
            <legend>Mentörlük süreci</legend>
            <Text label="Başlık" value={s.mentorship.title} onChange={(v) => up("mentorship", { ...s.mentorship, title: v })} />
            <Area label="Kısa açıklama" value={s.mentorship.text} onChange={(v) => up("mentorship", { ...s.mentorship, text: v })} rows={2} />
            {s.mentorship.steps.map((st, i) => (
              <div key={i} className="pn-subcard">
                <Text label={`Adım ${i + 1}`} value={st.title} onChange={(v) => up("mentorship", { ...s.mentorship, steps: s.mentorship.steps.map((x, j) => (j === i ? { ...x, title: v } : x)) })} />
                <Text label="Açıklama" value={st.text} onChange={(v) => up("mentorship", { ...s.mentorship, steps: s.mentorship.steps.map((x, j) => (j === i ? { ...x, text: v } : x)) })} />
                <div className="pn-row">
                  <button type="button" className="pn-link-btn" onClick={() => up("mentorship", { ...s.mentorship, steps: move(s.mentorship.steps, i, -1) })}>Yukarı</button>
                  <button type="button" className="pn-link-btn" onClick={() => up("mentorship", { ...s.mentorship, steps: s.mentorship.steps.filter((_, j) => j !== i) })}>Kaldır</button>
                </div>
              </div>
            ))}
            <button type="button" className="pn-btn pn-btn-soft" onClick={() => up("mentorship", { ...s.mentorship, steps: [...s.mentorship.steps, { title: "", text: "" }] })}>+ Adım ekle</button>
          </fieldset>

          <fieldset className="pn-group">
            <legend>Başvuru çağrısı</legend>
            <Text label="Başlık" value={s.apply.title} onChange={(v) => up("apply", { ...s.apply, title: v })} />
            <Text label="Metin" value={s.apply.text} onChange={(v) => up("apply", { ...s.apply, text: v })} />
          </fieldset>

          <fieldset className="pn-group">
            <legend>Hakkımda</legend>
            <Text label="Başlık" value={s.about.title} onChange={(v) => up("about", { ...s.about, title: v })} />
            <Area label="Tanıtım yazısı" value={s.about.text} onChange={(v) => up("about", { ...s.about, text: v })} rows={8} hint="Paragrafları boş satırla ayırın." />
            <Text label="İmza (site altında el yazısıyla)" value={s.signature} onChange={(v) => up("signature", v)} />
          </fieldset>
        </>
      )}

      {tab === "projeler" && (
        <fieldset className="pn-group">
          <legend>Projeler</legend>
          <label className="pn-switch"><input type="checkbox" checked={s.projectPhotos} onChange={(e) => up("projectPhotos", e.target.checked)} /><span>Proje fotoğraflarını sitede göster</span></label>
          <p className="pn-muted">Ana sayfada ilk 6 proje görünür. Yeni bir başarı geldiğinde &quot;Başarı etiketi&quot;ni doldur, kart parlak rozetle öne çıkar. En üste taşımak için &quot;Yukarı&quot;ya bas.</p>
          {s.projects.map((p, i) => {
            const set = (patch: Partial<typeof p>) => up("projects", s.projects.map((x, j) => (j === i ? { ...x, ...patch } : x)));
            return (
              <div key={i} className="pn-subcard">
                <label className="pn-switch"><input type="checkbox" checked={!p.hidden} onChange={(e) => set({ hidden: !e.target.checked })} /><span>{p.hidden ? "Gizli (sitede görünmüyor)" : "Sitede yayında"}</span></label>
                <label className="pn-switch"><input type="checkbox" checked={!!p.education} onChange={(e) => set({ education: e.target.checked })} /><span>{p.education ? "Eğitim ve Mentörlük sayfasında (Projeler listesinde yok)" : "Projeler listesinde"}</span></label>
                <Text label="Proje adı" value={p.title} onChange={(v) => set({ title: v })} />
                <Text label="Başarı etiketi (parlak rozet)" value={p.award} onChange={(v) => set({ award: v })} hint="Örn. Türkiye 3.'sü, Türkiye finali. Başarı yoksa boş bırak." />
                <Text label="Kısa açıklama" value={p.tagline} onChange={(v) => set({ tagline: v })} />
                <Area label="Ayrıntı (Projeler sayfasında)" value={p.text} onChange={(v) => set({ text: v })} rows={3} />
                <Select label="Kategori (Projeler sayfasındaki grup)" value={p.category ?? ""} options={PROJECT_CATEGORIES} onChange={(v) => set({ category: v || undefined })} />
                <details className="pn-details">
                  <summary>Detay sayfası alanları (boş bırakılan görünmez)</summary>
                  <Area label="Projenin amacı" value={p.goal ?? ""} onChange={(v) => set({ goal: v })} rows={2} />
                  <Area label="Problem" value={p.problem ?? ""} onChange={(v) => set({ problem: v })} rows={2} />
                  <Area label="Yöntem" value={p.method ?? ""} onChange={(v) => set({ method: v })} rows={2} />
                  <Area label="Teknolojik altyapı" value={p.tech ?? ""} onChange={(v) => set({ tech: v })} rows={2} />
                  <Area label="Rolüm" value={p.myRole ?? ""} onChange={(v) => set({ myRole: v })} rows={2} />
                  <Area label="Öğrencilerin katkısı" value={p.students ?? ""} onChange={(v) => set({ students: v })} rows={2} />
                  <Area label="Sonuçlar" value={p.results ?? ""} onChange={(v) => set({ results: v })} rows={2} />
                </details>
                <ImageInput label="Kapak fotoğrafı" folder="projects" defaultValue={p.image} onChange={(u) => set({ image: u })} />
                <div className="pn-field"><span>Etiketler</span><Chips value={p.tags} onChange={(v) => set({ tags: v })} /></div>
                <PhotoList label="Proje galerisi" folder="projects" value={p.gallery} onChange={(g) => set({ gallery: g })} />
                <Text label="Haber bağlantısı (altta 'Habere git' butonu olur)" value={p.url} onChange={(v) => set({ url: v })} inputMode="url" />
                <div className="pn-row">
                  <button type="button" className="pn-link-btn" onClick={() => up("projects", move(s.projects, i, -1))}>Yukarı</button>
                  <button type="button" className="pn-link-btn" onClick={() => up("projects", s.projects.filter((_, j) => j !== i))}>Kaldır</button>
                </div>
              </div>
            );
          })}
          <button type="button" className="pn-btn pn-btn-soft" onClick={() => up("projects", [...s.projects, { title: "", tagline: "", text: "", image: "", url: "", gallery: [], tags: [], award: "" }])}>+ Proje ekle</button>
        </fieldset>
      )}

      {tab === "yorumlar" && (
        <fieldset className="pn-group">
          <legend>Veli ve öğrenci yorumları</legend>
          <p className="pn-muted">Ana sayfada görünür. Sadece gerçek yorumları, kişinin izniyle ekle. Hiç yorum yoksa bölüm gizlenir.</p>
          {s.testimonials.map((t, i) => (
            <div key={i} className="pn-subcard">
              <Area label="Yorum" value={t.quote} rows={3} onChange={(v) => up("testimonials", s.testimonials.map((x, j) => (j === i ? { ...x, quote: v } : x)))} />
              <div className="pn-2col">
                <Text label="Ad" value={t.name} onChange={(v) => up("testimonials", s.testimonials.map((x, j) => (j === i ? { ...x, name: v } : x)))} hint="Örn. Ayşe K." />
                <Text label="Kim?" value={t.role} onChange={(v) => up("testimonials", s.testimonials.map((x, j) => (j === i ? { ...x, role: v } : x)))} hint="Örn. 7. sınıf velisi" />
              </div>
              <div className="pn-row">
                <button type="button" className="pn-link-btn" onClick={() => up("testimonials", move(s.testimonials, i, -1))}>Yukarı</button>
                <button type="button" className="pn-link-btn" onClick={() => up("testimonials", s.testimonials.filter((_, j) => j !== i))}>Kaldır</button>
              </div>
            </div>
          ))}
          <button type="button" className="pn-btn pn-btn-soft" onClick={() => up("testimonials", [...s.testimonials, { quote: "", name: "", role: "" }])}>+ Yorum ekle</button>
        </fieldset>
      )}

      {tab === "english" && (
        <fieldset className="pn-group">
          <legend>İngilizce sayfa (/en)</legend>
          <p className="pn-muted">Fotoğraflar, proje adları ve iletişim bilgileri Türkçe siteden gelir. Burada sadece İngilizce metinler var.</p>
          <Text label="Title" value={s.en.role} onChange={(v) => up("en", { ...s.en, role: v })} />
          <Text label="Headline" value={s.en.heroTitle} onChange={(v) => up("en", { ...s.en, heroTitle: v })} />
          <Area label="Intro" value={s.en.heroText} rows={2} onChange={(v) => up("en", { ...s.en, heroText: v })} />
          <Text label="Motto sentence" value={s.en.mottoLine} onChange={(v) => up("en", { ...s.en, mottoLine: v })} />
          <Area label="About" value={s.en.aboutText} rows={10} onChange={(v) => up("en", { ...s.en, aboutText: v })} />
          <Text label="Manifesto title" value={s.en.manifestoTitle} onChange={(v) => up("en", { ...s.en, manifestoTitle: v })} />
          <Area label="Manifesto (one paragraph per line)" value={s.en.manifestoLines.join("\n")} rows={6} onChange={(v) => up("en", { ...s.en, manifestoLines: v.split("\n") })} />
          <Text label="Manifesto closing" value={s.en.manifestoClosing} onChange={(v) => up("en", { ...s.en, manifestoClosing: v })} />
          {s.projects.filter((p) => p.title).map((p) => (
            <Text key={p.title} label={`Project: ${p.title}`} value={s.en.projectTaglines[p.title] ?? ""} onChange={(v) => up("en", { ...s.en, projectTaglines: { ...s.en.projectTaglines, [p.title]: v } })} />
          ))}
          {Array.from(new Set(s.projects.map((p) => p.award).filter(Boolean))).map((a) => (
            <Text key={a} label={`Badge: ${a}`} value={s.en.awards[a] ?? ""} onChange={(v) => up("en", { ...s.en, awards: { ...s.en.awards, [a]: v } })} />
          ))}
          <Text label="Contact title" value={s.en.contactTitle} onChange={(v) => up("en", { ...s.en, contactTitle: v })} />
          <Text label="Contact text" value={s.en.contactText} onChange={(v) => up("en", { ...s.en, contactText: v })} />
        </fieldset>
      )}

      {tab === "profil" && (
        <>
          <fieldset className="pn-group">
            <legend>Ana sayfadaki profil şeridi</legend>
            <div className="pn-field"><span>Başlıklar</span><Chips value={s.profileStrip} onChange={(v) => up("profileStrip", v)} /></div>
          </fieldset>

          <fieldset className="pn-group">
            <legend>Tamamlayıcı Potansiyeller sayfası</legend>
            <Text label="Başlık" value={s.potentials.title} onChange={(v) => up("potentials", { ...s.potentials, title: v })} />
            <Text label="Alt başlık" value={s.potentials.sub} onChange={(v) => up("potentials", { ...s.potentials, sub: v })} />
            <Text label="Durum notu" value={s.potentials.status} onChange={(v) => up("potentials", { ...s.potentials, status: v })} hint="Örn. Geliştirme ve araştırma aşamasında." />
            <Area label="Ana fikir" value={s.potentials.idea} onChange={(v) => up("potentials", { ...s.potentials, idea: v })} rows={3} />
            <div className="pn-field"><span>Temel kavramlar</span><Chips value={s.potentials.concepts} onChange={(v) => up("potentials", { ...s.potentials, concepts: v })} /></div>
            {s.potentials.sections.map((x, i) => (
              <div key={i} className="pn-subcard">
                <Text label={`Bölüm ${i + 1}`} value={x.title} onChange={(v) => up("potentials", { ...s.potentials, sections: s.potentials.sections.map((y, j) => (j === i ? { ...y, title: v } : y)) })} />
                <Area label="Metin" value={x.text} rows={4} onChange={(v) => up("potentials", { ...s.potentials, sections: s.potentials.sections.map((y, j) => (j === i ? { ...y, text: v } : y)) })} />
                <div className="pn-row">
                  <button type="button" className="pn-link-btn" onClick={() => up("potentials", { ...s.potentials, sections: move(s.potentials.sections, i, -1) })}>Yukarı</button>
                  <button type="button" className="pn-link-btn" onClick={() => up("potentials", { ...s.potentials, sections: s.potentials.sections.filter((_, j) => j !== i) })}>Kaldır</button>
                </div>
              </div>
            ))}
            <button type="button" className="pn-btn pn-btn-soft" onClick={() => up("potentials", { ...s.potentials, sections: [...s.potentials.sections, { title: "", text: "" }] })}>+ Bölüm ekle</button>
            <p className="pn-muted">Uygulama fotoğrafları, Projeler sekmesindeki &quot;Tamamlayıcı Potansiyeller&quot; projesinin galerisinden gelir.</p>
          </fieldset>

          <fieldset className="pn-group">
            <legend>Uluslararası Çalışmalar sayfası</legend>
            <Text label="Başlık" value={s.international.title} onChange={(v) => up("international", { ...s.international, title: v })} />
            <Area label="Giriş" value={s.international.intro} rows={3} onChange={(v) => up("international", { ...s.international, intro: v })} />
            {s.international.items.map((x, i) => {
              const set = (patch: Partial<typeof x>) => up("international", { ...s.international, items: s.international.items.map((y, j) => (j === i ? { ...y, ...patch } : y)) });
              return (
                <div key={i} className="pn-subcard">
                  <Text label="Program / faaliyet adı" value={x.title} onChange={(v) => set({ title: v })} />
                  <div className="pn-2col">
                    <Text label="Yer (şehir, ülke)" value={x.place} onChange={(v) => set({ place: v })} />
                    <Text label="Tarih" value={x.date} onChange={(v) => set({ date: v })} />
                  </div>
                  <div className="pn-2col">
                    <Text label="Görevim" value={x.role} onChange={(v) => set({ role: v })} hint="Katılımcı, eğitmen, koordinatör, proje temsilcisi..." />
                    <Text label="Kurum" value={x.org} onChange={(v) => set({ org: v })} />
                  </div>
                  <Area label="Açıklama / kazanımlar" value={x.text} rows={2} onChange={(v) => set({ text: v })} />
                  <Text label="Bağlantı (isteğe bağlı)" value={x.url} onChange={(v) => set({ url: v })} inputMode="url" />
                  <div className="pn-row">
                    <button type="button" className="pn-link-btn" onClick={() => up("international", { ...s.international, items: move(s.international.items, i, -1) })}>Yukarı</button>
                    <button type="button" className="pn-link-btn" onClick={() => up("international", { ...s.international, items: s.international.items.filter((_, j) => j !== i) })}>Kaldır</button>
                  </div>
                </div>
              );
            })}
            <button type="button" className="pn-btn pn-btn-soft" onClick={() => up("international", { ...s.international, items: [...s.international.items, { title: "", place: "", date: "", org: "", role: "", text: "", url: "" }] })}>+ Çalışma ekle</button>
          </fieldset>

          <fieldset className="pn-group">
            <legend>İletişim sayfası</legend>
            <Area label="Giriş" value={s.contact.intro} rows={2} onChange={(v) => up("contact", { ...s.contact, intro: v })} />
            <div className="pn-field"><span>Konular</span><Chips value={s.contact.topics} onChange={(v) => up("contact", { ...s.contact, topics: v })} /></div>
          </fieldset>
        </>
      )}

      {tab === "galeri" && (
        <fieldset className="pn-group">
          <legend>Galeri sayfası</legend>
          <p className="pn-muted">Projelere eklediğin fotoğraflar da galeride otomatik görünür.</p>
          {s.gallery.map((g, i) => (
            <div key={g.url + i} className="pn-subcard pn-gal-row">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.url} alt="" />
              <div className="pn-grow">
                <Text label="Açıklama" value={g.caption} onChange={(v) => up("gallery", s.gallery.map((x, j) => (j === i ? { ...x, caption: v } : x)))} />
                <Select label="Kategori" value={g.category ?? ""} options={GALLERY_CATEGORIES} onChange={(v) => up("gallery", s.gallery.map((x, j) => (j === i ? { ...x, category: v || undefined } : x)))} />
                <div className="pn-row">
                  <button type="button" className="pn-link-btn" onClick={() => up("gallery", move(s.gallery, i, -1))}>Yukarı</button>
                  <button type="button" className="pn-link-btn" onClick={() => up("gallery", s.gallery.filter((_, j) => j !== i))}>Kaldır</button>
                </div>
              </div>
            </div>
          ))}
          <PhotoList label="Yeni fotoğraf ekle" folder="galeri" value={[]} addOnly onChange={(g) => up("gallery", [...s.gallery, ...g.map((url) => ({ url, caption: "" }))])} />
        </fieldset>
      )}

      {tab === "manifesto" && (
        <fieldset className="pn-group">
          <legend>Manifesto</legend>
          <Text label="Başlık" value={s.manifesto.title} onChange={(v) => up("manifesto", { ...s.manifesto, title: v })} />
          {s.manifesto.lines.map((l, i) => (
            <div key={i} className="pn-subcard">
              <Area label={`Paragraf ${i + 1}`} value={l} rows={2} onChange={(v) => up("manifesto", { ...s.manifesto, lines: s.manifesto.lines.map((x, j) => (j === i ? v : x)) })} />
              <button type="button" className="pn-link-btn" onClick={() => up("manifesto", { ...s.manifesto, lines: s.manifesto.lines.filter((_, j) => j !== i) })}>Kaldır</button>
            </div>
          ))}
          <button type="button" className="pn-btn pn-btn-soft" onClick={() => up("manifesto", { ...s.manifesto, lines: [...s.manifesto.lines, ""] })}>+ Paragraf ekle</button>
          <Text label="Kapanış cümlesi (el yazısıyla)" value={s.manifesto.closing} onChange={(v) => up("manifesto", { ...s.manifesto, closing: v })} />
        </fieldset>
      )}

      {tab === "gorunum" && (
        <fieldset className="pn-group">
          <legend>Tema</legend>
          <p className="pn-muted">Bir tema seç; tüm sitenin zemini, yazıları, butonları ve vurguları birlikte değişir. Sonra istersen tek tek renkleri ayarla.</p>
          <div className="pn-themes">
            {THEMES.map((t) => {
              const active = JSON.stringify(t.theme) === JSON.stringify(s.theme);
              return (
                <button key={t.key} type="button" className="pn-theme" aria-pressed={active} onClick={() => setS((p) => ({ ...p, theme: t.theme, accent: t.theme.accent }))}>
                  <span className="pn-theme-prev" style={{ background: t.theme.paper, color: t.theme.ink, borderColor: t.theme.line }}>
                    <b style={{ fontFamily: "var(--font-serif)" }}>Aa</b>
                    <i style={{ background: t.theme.accent }} />
                    <i style={{ background: t.theme.gold }} />
                    <i style={{ background: t.theme.skin }} />
                  </span>
                  <span>{t.name}</span>
                </button>
              );
            })}
          </div>
          <div className="pn-2col">
            <ColorField label="Buton rengi" value={s.theme.accent} onChange={(v) => setS((p) => ({ ...p, accent: v, theme: { ...p.theme, accent: v } }))} />
            <ColorField label="Vurgu rengi" value={s.theme.gold} onChange={(v) => setS((p) => ({ ...p, theme: { ...p.theme, gold: v } }))} />
            <ColorField label="Zemin" value={s.theme.paper} onChange={(v) => setS((p) => ({ ...p, theme: { ...p.theme, paper: v } }))} />
            <ColorField label="Yazı rengi" value={s.theme.ink} onChange={(v) => setS((p) => ({ ...p, theme: { ...p.theme, ink: v } }))} />
          </div>
          <div className="pn-preview" style={{ background: s.theme.paper, color: s.theme.ink, ["--accent" as string]: s.theme.accent }}>
            <span style={{ font: "500 24px/1.1 var(--font-serif)" }}>Potansiyeli keşfetmek</span>
            <span className="pn-preview-btn">Başvuru yap</span>
            <span className="pn-preview-hand" style={{ color: s.theme.goldText }}>2025 Yılın Öğretmeni</span>
          </div>
        </fieldset>
      )}

      {tab === "menu" && (
        <fieldset className="pn-group">
          <legend>Üst menü</legend>
          <p className="pn-muted">Kapalı olan sayfa menüde görünmez. Sırayı oklarla değiştirin.</p>
          <ul className="pn-order">
            {s.menu.map((m, i) => (
              <li key={m.key}>
                <label className="pn-switch"><input type="checkbox" checked={m.visible} onChange={(e) => up("menu", s.menu.map((x, j) => (j === i ? { ...x, visible: e.target.checked } : x)))} /><span className="sr-only">Görünür</span></label>
                <input className="pn-order-input" value={m.label} onChange={(e) => up("menu", s.menu.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} aria-label="Menü adı" />
                <span className="pn-order-btns">
                  <button type="button" aria-label="Yukarı" onClick={() => up("menu", move(s.menu, i, -1))}>↑</button>
                  <button type="button" aria-label="Aşağı" onClick={() => up("menu", move(s.menu, i, 1))}>↓</button>
                </span>
              </li>
            ))}
          </ul>
        </fieldset>
      )}

      {tab === "anasayfa" && (
        <fieldset className="pn-group">
          <legend>Ana sayfa bölümleri</legend>
          <p className="pn-muted">Giriş bölümü her zaman en üstte. Diğerlerini açıp kapatın, sıralayın.</p>
          <ul className="pn-order">
            {s.home.map((m, i) => (
              <li key={m.key}>
                <label className="pn-switch"><input type="checkbox" checked={m.visible} onChange={(e) => up("home", s.home.map((x, j) => (j === i ? { ...x, visible: e.target.checked } : x)))} /><span>{m.label}</span></label>
                <span className="pn-order-btns">
                  <button type="button" aria-label="Yukarı" onClick={() => up("home", move(s.home, i, -1))}>↑</button>
                  <button type="button" aria-label="Aşağı" onClick={() => up("home", move(s.home, i, 1))}>↓</button>
                </span>
              </li>
            ))}
          </ul>
          <legend className="pn-legend2">Başarı kategorileri</legend>
          <Chips value={s.categories} onChange={(v) => up("categories", v)} />
        </fieldset>
      )}

      {tab === "iletisim" && (
        <fieldset className="pn-group">
          <legend>Kimlik ve iletişim</legend>
          <Text label="Ad soyad" value={s.name} onChange={(v) => up("name", v)} />
          <Text label="Kısa ad (logo)" value={s.shortName} onChange={(v) => up("shortName", v)} />
          <Text label="Unvan" value={s.role} onChange={(v) => up("role", v)} />
          <Text label="WhatsApp numarası" value={s.whatsapp} onChange={(v) => up("whatsapp", v)} hint="Örn. +90 538 506 25 48" inputMode="tel" />
          <Text label="E-posta" value={s.email} onChange={(v) => up("email", v)} inputMode="email" />
          <Text label="Instagram adresi" value={s.instagram} onChange={(v) => up("instagram", v)} inputMode="url" />
          <Text label="LinkedIn adresi" value={s.linkedin} onChange={(v) => up("linkedin", v)} inputMode="url" />
          <Text label="Konum" value={s.location} onChange={(v) => up("location", v)} />
          <Text label="Sayfa altındaki unvan" value={s.footerRole} onChange={(v) => up("footerRole", v)} />
        </fieldset>
      )}

      {tab === "linkler" && (
        <fieldset className="pn-group">
          <legend>/linkler sayfası (Instagram bio)</legend>
          <p className="pn-muted">Başvuru, WhatsApp, Projeler, Galeri ve Mentörlük her zaman var. Buraya ek bağlantı ekleyebilirsiniz.</p>
          {s.links.map((l, i) => (
            <div key={i} className="pn-subcard">
              <Text label="Yazı" value={l.label} onChange={(v) => up("links", s.links.map((x, j) => (j === i ? { ...x, label: v } : x)))} />
              <Text label="Bağlantı" value={l.url} onChange={(v) => up("links", s.links.map((x, j) => (j === i ? { ...x, url: v } : x)))} inputMode="url" />
              <div className="pn-row">
                <button type="button" className="pn-link-btn" onClick={() => up("links", move(s.links, i, -1))}>Yukarı</button>
                <button type="button" className="pn-link-btn" onClick={() => up("links", s.links.filter((_, j) => j !== i))}>Kaldır</button>
              </div>
            </div>
          ))}
          <button type="button" className="pn-btn pn-btn-soft" onClick={() => up("links", [...s.links, { label: "", url: "https://" }])}>+ Bağlantı ekle</button>
        </fieldset>
      )}

      {tab === "kvkk" && (
        <fieldset className="pn-group">
          <legend>KVKK aydınlatma metni</legend>
          <p className="pn-muted">Başvuru formundaki onay kutusu bu metne bağlanır. Bir hukukçuya kontrol ettirmeniz önerilir.</p>
          <Area label="Metin" value={s.kvkk} onChange={(v) => up("kvkk", v)} rows={18} hint="Başlıkları ayrı satıra, paragrafları boş satırla ayırın." />
        </fieldset>
      )}

      <div className="pn-sticky-actions">
        <Submit>Kaydet</Submit>
        <Msg state={state} />
      </div>
    </form>
  );
}

function Text({ label, value, onChange, hint, inputMode }: { label: string; value: string; onChange: (v: string) => void; hint?: string; inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"] }) {
  return (
    <label className="pn-field">
      <span>{label}{hint ? <small> {hint}</small> : null}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} inputMode={inputMode} />
    </label>
  );
}

function Area({ label, value, onChange, rows = 4, hint }: { label: string; value: string; onChange: (v: string) => void; rows?: number; hint?: string }) {
  return (
    <label className="pn-field">
      <span>{label}{hint ? <small> {hint}</small> : null}</span>
      <textarea value={value} rows={rows} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function Select({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <label className="pn-field">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Seçilmedi</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
        {value && !options.includes(value) ? <option value={value}>{value}</option> : null}
      </select>
    </label>
  );
}

function Chips({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const [draft, setDraft] = useState("");
  return (
    <div className="pn-field">
      <div className="pn-chips">
        {value.map((c) => (
          <span key={c} className="pn-chip pn-chip-static">
            {c}
            <button type="button" aria-label={`${c} kaldır`} onClick={() => onChange(value.filter((x) => x !== c))}>×</button>
          </span>
        ))}
      </div>
      <div className="pn-row">
        <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Yeni kategori" aria-label="Yeni kategori" />
        <button type="button" className="pn-btn pn-btn-soft" onClick={() => { const v = draft.trim(); if (v && !value.includes(v)) onChange([...value, v]); setDraft(""); }}>Ekle</button>
      </div>
    </div>
  );
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="pn-field pn-color">
      <span>{label}</span>
      <span className="pn-row">
        <input type="color" value={value} onChange={(e) => onChange(e.target.value.toUpperCase())} />
        <input value={value} onChange={(e) => onChange(e.target.value)} maxLength={7} aria-label={`${label} kodu`} />
      </span>
    </label>
  );
}
