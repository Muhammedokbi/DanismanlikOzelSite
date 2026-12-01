"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { submitComment, type CommentState } from "./actions";

export function CommentForm() {
  const [state, action, pending] = useActionState<CommentState, FormData>(submitComment, { ok: false });
  const tRef = useRef<HTMLInputElement>(null);
  const errRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => { if (state.error) errRef.current?.focus(); }, [state]);

  if (state.ok) {
    return (
      <div className="done" role="status">
        <h2>Teşekkürler!</h2>
        <p>Yorumunuz bana ulaştı. Okuyup onayladıktan sonra sitede yayınlanacak.</p>
        <div className="actions"><Link className="btn btn-alt" href="/">Ana sayfaya dön</Link></div>
      </div>
    );
  }

  return (
    <form className="form" action={action} onFocusCapture={() => { if (tRef.current && !tRef.current.value) tRef.current.value = String(Date.now()); }}>
      {state.error ? <p ref={errRef} tabIndex={-1} className="form-msg err full" role="alert">{state.error}</p> : null}
      <div className="field">
        <label htmlFor="name">Adınız</label>
        <input id="name" name="name" required maxLength={80} autoComplete="name" placeholder="Örn. Ayşe K." />
      </div>
      <div className="field">
        <label htmlFor="role">Kimsiniz? <span className="hint">(isteğe bağlı)</span></label>
        <input id="role" name="role" maxLength={80} placeholder="Örn. 7. sınıf velisi, öğrenci" />
      </div>
      <div className="field full">
        <label htmlFor="contact">Telefon ya da e-posta <span className="hint">(sitede gösterilmez, sadece gerekirse size ulaşmak için)</span></label>
        <input id="contact" name="contact" required maxLength={120} autoComplete="email" inputMode="email" placeholder="05xx xxx xx xx ya da ornek@gmail.com" />
      </div>
      <div className="field full">
        <label htmlFor="text">Yorumunuz</label>
        <textarea id="text" name="text" required minLength={20} maxLength={1200} placeholder="Mentörlük sürecinde neler yaşadınız, neler değişti?" />
      </div>
      <label className="check full">
        <input type="checkbox" name="consent" required />
        <span>Yorumumun adımla birlikte sitede yayınlanmasına izin veriyorum. Lütfen yorum metnine çocuğunuzun tam adını, okulunu veya telefon gibi kişisel bilgileri yazmayın. <Link href="/kvkk" target="_blank">KVKK</Link></span>
      </label>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <input ref={tRef} type="hidden" name="t" defaultValue="" />
      <div className="full">
        <button className="btn btn-main" type="submit" disabled={pending}>{pending ? "Gönderiliyor…" : "Yorumu gönder"}</button>
      </div>
    </form>
  );
}
