import type { MetadataRoute } from "next";
import { getAchievements, getPosts, getPrograms } from "@/lib/data";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://muzeyyenmerve.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [ach, posts, programs] = await Promise.all([getAchievements(), getPosts(), getPrograms()]);
  const pages = ["", "/projeler", "/mentorluk", "/basarilar", "/hakkimda", "/blog", "/basvur", "/linkler", "/kvkk"].map((p) => ({ url: `${SITE}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 }));
  return [
    ...pages,
    ...ach.map((a) => ({ url: `${SITE}/basarilar/${a.slug}`, lastModified: a.happened_on, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${SITE}/blog/${p.slug}`, lastModified: p.published_on, priority: 0.5 })),
    ...programs.map((p) => ({ url: `${SITE}/mentorluk/${p.slug}`, priority: 0.6 })),
  ];
}
