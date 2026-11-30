"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useFormStatus } from "react-dom";
import { browserClient } from "@/lib/supabase/browser";

export function Submit({ children, pendingText = "Kaydediliyor…", className = "pn-btn pn-btn-main" }: { children: React.ReactNode; pendingText?: string; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button className={className} disabled={pending} aria-busy={pending}>
      {pending ? pendingText : children}
    </button>
  );
}

export function Msg({ state }: { state: { ok: boolean; message?: string } }) {
  if (!state.message) return null;
  return (
    <p className={state.ok ? "pn-ok" : "pn-alert"} role={state.ok ? "status" : "alert"}>
      {state.message}
    </p>
  );
}

// Fotoğrafı telefonda küçültür (en fazla 1600 px, WebP) ve doğrudan depoya yükler.
async function compress(file: File, max = 1600): Promise<Blob> {
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" } as ImageBitmapOptions);
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * scale);
  const h = Math.round(bmp.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, w, h);
  return new Promise((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error("Görsel işlenemedi"))), "image/webp", 0.82));
}

export function ImageInput({ name, defaultValue, folder, label = "Fotoğraf", round, onChange }: { name?: string; defaultValue?: string | null; folder: string; label?: string; round?: boolean; onChange?: (url: string) => void }) {
  const [url, setUrlState] = useState(defaultValue ?? "");
  const setUrl = (u: string) => { setUrlState(u); onChange?.(u); };
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const input = useRef<HTMLInputElement>(null);

  async function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setErr("");
    setBusy(true);
    try {
      const blob = await compress(file);
      const supabase = browserClient();
      const path = `${folder}/${crypto.randomUUID()}.webp`;
      const { error } = await supabase.storage.from("media").upload(path, blob, { contentType: "image/webp", cacheControl: "31536000" });
      if (error) throw error;
      setUrl(supabase.storage.from("media").getPublicUrl(path).data.publicUrl);
    } catch (e) {
      setErr(e instanceof Error ? `Yüklenemedi: ${e.message}` : "Yüklenemedi");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div className="pn-field">
      <span>{label}</span>
      <div className={`pn-image ${round ? "round" : ""}`}>
        {url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt="" />
        ) : (
          <span className="pn-image-empty">Fotoğraf yok</span>
        )}
        {busy ? <span className="pn-image-busy">Yükleniyor…</span> : null}
      </div>
      <div className="pn-row">
        <label className="pn-btn pn-btn-soft">
          {url ? "Değiştir" : "Fotoğraf seç"}
          <input ref={input} type="file" accept="image/*" onChange={onPick} hidden />
        </label>
        {url ? <button type="button" className="pn-btn pn-btn-ghost" onClick={() => setUrl("")}>Kaldır</button> : null}
      </div>
      {err ? <small className="pn-err">{err}</small> : null}
      {name ? <input type="hidden" name={name} value={url} /> : null}
    </div>
  );
}

// Tek tıkla çalışan sunucu işlemi (yayınla/gizle vb.)
export function ActionButton({ action, children, className = "pn-btn pn-btn-soft", confirm: ask }: { action: () => Promise<unknown>; children: React.ReactNode; className?: string; confirm?: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      className={className}
      disabled={pending}
      aria-busy={pending}
      onClick={() => {
        if (ask && !window.confirm(ask)) return;
        start(async () => { await action(); });
      }}
    >
      {pending ? "…" : children}
    </button>
  );
}

export function Flash({ text }: { text: string }) {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 3500);
    return () => clearTimeout(t);
  }, []);
  return show ? <p className="pn-toast" role="status">{text}</p> : null;
}
