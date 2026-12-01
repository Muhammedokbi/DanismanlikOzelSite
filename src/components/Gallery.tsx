"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Item = { url: string; caption?: string };
const isVideo = (u: string) => /\.(mp4|webm|mov)(\?|$)/i.test(u);

// Fotoğraf ızgarası; dokununca büyük açılır, oklarla / kaydırarak gezilir.
export function Gallery({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const list = items.filter((i) => i.url);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const go = (step: number) => setOpen((o) => (o === null ? o : (o + step + list.length) % list.length));

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!list.length) return null;
  const cur = open !== null ? list[open] : null;

  return (
    <>
      <ul className="gallery">
        {list.map((it, i) => (
          <li key={it.url}>
            <button type="button" className="gallery-item" onClick={() => setOpen(i)} aria-label={`${it.caption ? `${it.caption}, ` : ""}${isVideo(it.url) ? "videoyu oynat" : "büyüt"}`}>
              {isVideo(it.url) ? (
                <>
                  <video src={`${it.url}#t=0.5`} muted playsInline preload="metadata" aria-hidden="true" />
                  <span className="gallery-play" aria-hidden="true">▶</span>
                </>
              ) : (
                <Image src={it.url} alt={it.caption ?? ""} fill sizes="(min-width: 1000px) 33vw, 50vw" />
              )}
            </button>
            {it.caption ? <p className="gallery-cap">{it.caption}</p> : null}
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="lightbox"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {cur ? (
          <figure>
            <div className="lightbox-img">
              {isVideo(cur.url) ? (
                <video key={cur.url} src={cur.url} controls autoPlay playsInline className="lightbox-video" />
              ) : (
                <Image src={cur.url} alt={cur.caption ?? ""} fill sizes="100vw" />
              )}
            </div>
            <figcaption>{cur.caption}<span>{(open ?? 0) + 1} / {list.length}</span></figcaption>
          </figure>
        ) : null}
        <button type="button" className="lb-close" onClick={() => setOpen(null)} aria-label="Kapat">×</button>
        {list.length > 1 ? (
          <>
            <button type="button" className="lb-prev" onClick={() => go(-1)} aria-label="Önceki">‹</button>
            <button type="button" className="lb-next" onClick={() => go(1)} aria-label="Sonraki">›</button>
          </>
        ) : null}
      </dialog>
    </>
  );
}
