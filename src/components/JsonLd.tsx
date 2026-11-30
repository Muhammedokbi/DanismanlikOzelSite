import type { Settings } from "@/lib/types";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://muzeyyenmerve.com";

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
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }} />;
}
