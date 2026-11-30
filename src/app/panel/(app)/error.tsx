"use client";

export default function PanelError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="pn-page">
      <div className="pn-card pn-empty-card">
        <h1>Bu ekran açılamadı</h1>
        <p className="pn-muted">İnternet bağlantını kontrol edip tekrar dene. Sorun sürerse bu kodu ilet: {error.digest ?? "yok"}</p>
        <button className="pn-btn pn-btn-main" onClick={reset}>Tekrar dene</button>
      </div>
    </div>
  );
}
