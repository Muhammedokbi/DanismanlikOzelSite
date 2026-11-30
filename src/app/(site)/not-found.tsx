import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-head" style={{ minHeight: "50vh" }}>
      <p className="hand" style={{ fontSize: 32 }}>Bu sayfa defterde yok.</p>
      <h1 className="h-page">Aradığınız sayfa bulunamadı.</h1>
      <div className="actions"><Link className="btn btn-main" href="/">Ana sayfaya dön</Link></div>
    </section>
  );
}
