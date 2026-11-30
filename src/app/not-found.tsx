import Link from "next/link";
import "./(site)/site.css";

export default function NotFound() {
  return (
    <main className="page-head" style={{ minHeight: "80vh", alignContent: "center" }}>
      <p className="hand" style={{ fontSize: 32 }}>Bu sayfa defterde yok.</p>
      <h1 className="h-page">Aradığınız sayfa bulunamadı.</h1>
      <div className="actions"><Link className="btn btn-main" href="/">Ana sayfaya dön</Link></div>
    </main>
  );
}
