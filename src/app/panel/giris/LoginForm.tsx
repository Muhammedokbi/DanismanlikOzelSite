"use client";

import { useActionState, useState } from "react";
import { requestReset, signIn } from "./actions";

export function LoginForm({ notice }: { notice?: string }) {
  const [state, action, pending] = useActionState(signIn, {});
  const [reset, resetAction, resetPending] = useActionState(requestReset, {});
  const [forgot, setForgot] = useState(false);
  const error = state.error ?? notice;

  if (forgot) {
    return reset.ok ? (
      <div className="pn-login-form">
        <p className="pn-ok" role="status">Hesap varsa şifre belirleme bağlantısı e-postana gönderildi. Bağlantıyı bu telefonda/tarayıcıda aç.</p>
        <button type="button" className="pn-link-btn" onClick={() => setForgot(false)}>Girişe dön</button>
      </div>
    ) : (
      <form action={resetAction} className="pn-login-form">
        {reset.error ? <p className="pn-alert" role="alert">{reset.error}</p> : null}
        <label className="pn-field"><span>E-posta</span><input name="email" type="email" autoComplete="username" inputMode="email" required /></label>
        <button className="pn-btn pn-btn-main pn-btn-block" disabled={resetPending}>{resetPending ? "Gönderiliyor…" : "Bağlantı gönder"}</button>
        <button type="button" className="pn-link-btn" onClick={() => setForgot(false)}>Girişe dön</button>
      </form>
    );
  }

  return (
    <form action={action} className="pn-login-form">
      {error ? <p className="pn-alert" role="alert">{error}</p> : null}
      <label className="pn-field">
        <span>E-posta</span>
        <input name="email" type="email" autoComplete="username" inputMode="email" required />
      </label>
      <label className="pn-field">
        <span>Şifre</span>
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      <button className="pn-btn pn-btn-main pn-btn-block" disabled={pending}>{pending ? "Giriş yapılıyor…" : "Giriş yap"}</button>
      <button type="button" className="pn-link-btn" onClick={() => setForgot(true)}>Şifremi unuttum</button>
    </form>
  );
}
