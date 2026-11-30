"use client";

import { useActionState } from "react";
import { setPassword } from "./actions";

export function PasswordForm() {
  const [state, action, pending] = useActionState(setPassword, {});
  return (
    <form action={action} className="pn-login-form">
      {state.error ? <p className="pn-alert" role="alert">{state.error}</p> : null}
      <label className="pn-field"><span>Yeni şifre</span><input name="p1" type="password" autoComplete="new-password" minLength={10} required /></label>
      <label className="pn-field"><span>Yeni şifre (tekrar)</span><input name="p2" type="password" autoComplete="new-password" minLength={10} required /></label>
      <button className="pn-btn pn-btn-main pn-btn-block" disabled={pending}>{pending ? "Kaydediliyor…" : "Şifreyi kaydet"}</button>
    </form>
  );
}
