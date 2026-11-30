"use client";

import Link from "next/link";

export default function SiteError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="page-head" style={{ minHeight: "50vh" }}>
      <p className="hand" style={{ fontSize: 30 }}>Bir şeyler ters gitti.</p>
      <h1 className="h-page">Sayfa şu an açılamadı.</h1>
      <div className="actions">
        <button className="btn btn-main" onClick={reset}>Tekrar dene</button>
        <Link className="btn btn-alt" href="/">Ana sayfa</Link>
      </div>
    </section>
  );
}
