import type { MetadataRoute } from "next";
import { getAboutItems, getAchievements, getPosts, getPrograms, getSettings } from "@/lib/data";
import { slugify } from "@/lib/format";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://muzeyyenmerve.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [ach, posts, programs, s, about] = await Promise.all([getAchievements(), getPosts(), getPrograms(), getSettings(), getAboutItems()]);
  const pages = ["", "/projeler", "/galeri", "/mentorluk", "/basarilar", "/hakkimda", "/blog", "/basvur", "/linkler", "/kvkk"].map((p) => ({ url: `${SITE}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 }));
  return [
    ...pages,
    ...ach.map((a) => ({ url: `${SITE}/basarilar/${a.slug}`, lastModified: a.happened_on, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${SITE}/blog/${p.slug}`, lastModified: p.published_on, priority: 0.5 })),
    ...s.projects.filter((p) => p.title).map((p) => ({ url: `${SITE}/projeler/${slugify(p.title)}`, priority: 0.7 })),
    ...about.filter((i) => i.kind === "press").map((i) => ({ url: `${SITE}/basinda/${i.id}`, priority: 0.4 })),
    ...programs.map((p) => ({ url: `${SITE}/mentorluk/${p.slug}`, priority: 0.6 })),
  ];
}
