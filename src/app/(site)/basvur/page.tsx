import type { Metadata } from "next";
import { Suspense } from "react";
import { getPrograms, getSettings, mentorshipOpen } from "@/lib/data";
import { waLink } from "@/lib/format";
import { WhatsAppIcon } from "@/components/WhatsApp";
import { ApplyForm } from "./ApplyForm";

export const metadata: Metadata = {
  alternates: { canonical: "/basvur" },
  title: "Başvur",
  description: "Başvuru ve iletişim formu. Dilerseniz WhatsApp'tan da yazabilirsiniz.",
};

export default async function Page() {
  const [s, programs] = await Promise.all([getSettings(), getPrograms()]);
  const wa = waLink(s.whatsapp, "Merhaba, bilgi almak istiyorum.");
  return (
    <>
      <header className="page-head">
        <h1 className="h-page">Başvuru</h1>
        <p className="lede">Formu doldurun, sizi arayayım. İsterseniz doğrudan WhatsApp&apos;tan da yazabilirsiniz.</p>
        {s.whatsapp ? (
          <div><a className="btn btn-wa" href={wa} target="_blank" rel="noopener"><WhatsAppIcon /> WhatsApp&apos;tan yaz</a></div>
        ) : null}
      </header>
      <div className="wrap" style={{ maxWidth: 860, paddingBottom: 40 }}>
        <Suspense fallback={<div className="form" style={{ minHeight: 600 }} />}>
          <ApplyForm programs={mentorshipOpen(s) ? programs.map((p) => p.title) : []} waHref={wa} />
        </Suspense>
      </div>
    </>
  );
}
