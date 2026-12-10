import type { Settings } from "@/lib/types";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://muzeyyenmerve.com";

// "<" kaçışı: metinde </script> geçse bile sayfa bozulmaz
function LdScript({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

// Google'a kim olduğunu anlatan yapılandırılmış veri
export function PersonJsonLd({ s }: { s: Settings }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: s.name,
    jobTitle: s.role,
    url: SITE,
    image: s.portrait || undefined,
    email: s.email ? `mailto:${s.email}` : undefined,
    address: { "@type": "PostalAddress", addressLocality: s.location, addressCountry: "TR" },
    award: "2025 Yılın Öğretmeni",
    sameAs: [s.instagram, s.linkedin].filter(Boolean),
  };
  return <LdScript data={data} />;
}

export function ArticleJsonLd({ title, description, date, image, path, author }: { title: string; description: string; date: string; image?: string | null; path: string; author: string }) {
  return (
    <LdScript
      data={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: title,
        description,
        datePublished: date,
        image: image || `${SITE}/opengraph-image`,
        mainEntityOfPage: `${SITE}${path}`,
        author: { "@type": "Person", name: author, url: SITE },
      }}
    />
  );
}

/** Sayfa yolu: Google arama sonuçlarında "Ana Sayfa › Basında" gibi görünür */
export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  const list = [{ name: "Ana Sayfa", path: "/" }, ...items];
  return (
    <LdScript
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: list.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE}${it.path === "/" ? "" : it.path}` })),
      }}
    />
  );
}

/** Ana sayfa ve Hakkımda: site ve profil sayfası tanımı */
export function ProfileJsonLd({ s }: { s: Settings }) {
  return (
    <LdScript
      data={[
        { "@context": "https://schema.org", "@type": "WebSite", name: s.name, url: SITE, inLanguage: ["tr", "en"] },
        {
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: `${SITE}/hakkimda`,
          mainEntity: { "@type": "Person", name: s.name, jobTitle: s.role, url: SITE, sameAs: [s.instagram, s.linkedin].filter(Boolean) },
        },
      ]}
    />
  );
}
