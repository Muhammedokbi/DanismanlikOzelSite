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
