"use client";

import { useActionState, useState, useTransition } from "react";
import { connectInstagram, importLinkedIn, runInstagramSync, type Result } from "../actions";
import { Msg, Submit } from "../ui";

export function LinkedInImport() {
  const [state, action] = useActionState<Result, FormData>(importLinkedIn, { ok: false });
  return (
    <form action={action} className="pn-form pn-form-tight">
      <label className="pn-field">
        <span>LinkedIn gönderi bağlantısı</span>
        <input name="url" type="url" inputMode="url" placeholder="https://www.linkedin.com/posts/…" required />
      </label>
      <Submit pendingText="Getiriliyor…">Getir</Submit>
      <Msg state={state} />
    </form>
  );
}

export function InstagramSync() {
  const [pending, start] = useTransition();
  const [res, setRes] = useState<Result>({ ok: false });
  return (
    <div className="pn-row pn-wrap">
      <button className="pn-btn pn-btn-soft" disabled={pending} onClick={() => start(async () => setRes(await runInstagramSync()))}>
        {pending ? "Çekiliyor…" : "Şimdi çek"}
      </button>
      <Msg state={res} />
    </div>
  );
}

export function InstagramConnect() {
  const [state, action] = useActionState<Result, FormData>(connectInstagram, { ok: false });
  return (
    <form action={action} className="pn-form pn-form-tight">
      <label className="pn-field">
        <span>Instagram erişim anahtarı</span>
        <input name="token" type="password" autoComplete="off" required />
      </label>
      <Submit pendingText="Bağlanıyor…">Bağla</Submit>
      <Msg state={state} />
    </form>
  );
}
