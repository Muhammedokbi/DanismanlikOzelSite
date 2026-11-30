"use client";

import { useActionState } from "react";
import { signIn } from "./actions";

export function LoginForm({ notice }: { notice?: string }) {
  const [state, action, pending] = useActionState(signIn, {});
  const error = state.error ?? notice;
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
    </form>
  );
}
