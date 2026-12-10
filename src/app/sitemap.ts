import type { MetadataRoute } from "next";
import { getAboutItems, getPosts, getPrograms, getSettings, mentorshipOpen } from "@/lib/data";
import { slugify } from "@/lib/format";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://muzeyyenmerve.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, programs, s, about] = await Promise.all([getPosts(), getPrograms(), getSettings(), getAboutItems()]);
  const pages = ["", "/projeler", "/galeri", "/egitim", "/tamamlayici-potansiyeller", "/uluslararasi", "/basinda", "/iletisim", "/hakkimda", "/blog", /* "/basvur", */ "/linkler", "/kvkk", "/yorum", "/en"].map((p) => ({ url: `${SITE}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 }));
  return [
    ...pages,
    ...posts.map((p) => ({ url: `${SITE}/blog/${p.slug}`, lastModified: p.published_on, priority: 0.5 })),
    ...s.projects.filter((p) => p.title).map((p) => ({ url: `${SITE}/projeler/${slugify(p.title)}`, priority: 0.7 })),
    ...about.filter((i) => i.kind === "press").map((i) => ({ url: `${SITE}/basinda/${i.id}`, priority: 0.4 })),
    ...(mentorshipOpen(s) ? [{ url: `${SITE}/mentorluk`, priority: 0.6 }, ...programs.map((p) => ({ url: `${SITE}/mentorluk/${p.slug}`, priority: 0.6 }))] : []),
  ];
}
