"use client";

import { useActionState, useState, useTransition } from "react";
import { addPanelUser, removePanelUser, setPanelPassword, type Result, type UserRow } from "./actions";
import { Msg, Submit } from "../ui";

const fmt = (d: string | null) => (d ? new Date(d).toLocaleString("tr-TR", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "Hiç girmedi");

export function Users({ users }: { users: UserRow[] }) {
  const [state, action] = useActionState<Result, FormData>(addPanelUser, { ok: false });
  return (
    <>
      <section className="pn-card">
        <div className="pn-card-head"><h2>Panele erişimi olanlar</h2><span className="pn-pill">{users.length}</span></div>
        <ul className="pn-list pn-users">
          {users.map((u) => <UserItem key={u.id} u={u} />)}
        </ul>
        <p className="pn-muted">Şifreler güvenlik için şifrelenmiş saklanır; kimse (biz dahil) göremez. Unutulursa buradan yenisi belirlenir.</p>
      </section>

      <section className="pn-card">
        <div className="pn-card-head"><h2>Yeni kullanıcı ekle</h2></div>
        <form action={action} className="pn-form pn-form-tight">
          <label className="pn-field"><span>E-posta</span><input name="email" type="email" required autoComplete="off" /></label>
          <label className="pn-field"><span>Şifre <small>(en az 8 karakter)</small></span><input name="password" type="password" minLength={8} required autoComplete="new-password" /></label>
          <Submit pendingText="Ekleniyor…">Ekle</Submit>
          <Msg state={state} />
        </form>
      </section>
    </>
  );
}

function UserItem({ u }: { u: UserRow }) {
  const [open, setOpen] = useState(false);
  const [pwState, pwAction] = useActionState<Result, FormData>(setPanelPassword, { ok: false });
  const [res, setRes] = useState<Result>({ ok: false });
  const [pending, start] = useTransition();
  return (
    <li className="pn-user">
      <div className="pn-card-head">
        <span className="pn-grow"><b>{u.email}{u.isMe ? " (sen)" : ""}</b><small>Eklendi: {fmt(u.created_at)} · Son giriş: {fmt(u.last_sign_in_at)}</small></span>
      </div>
      <div className="pn-row pn-wrap">
        <button type="button" className="pn-btn pn-btn-soft pn-btn-sm" onClick={() => setOpen((o) => !o)}>{open ? "Vazgeç" : "Şifre değiştir"}</button>
        {!u.isMe ? (
          <button
            type="button"
            className="pn-btn pn-btn-danger pn-btn-sm"
            disabled={pending}
            onClick={() => {
              if (!window.confirm(`${u.email} panelden çıkarılsın mı? Hesabı kapatılır.`)) return;
              start(async () => setRes(await removePanelUser(u.id)));
            }}
          >
            Erişimi kaldır
          </button>
        ) : null}
      </div>
      {open ? (
        <form action={pwAction} className="pn-row pn-wrap" style={{ marginTop: 8 }}>
          <input type="hidden" name="id" value={u.id} />
          <input name="password" type="password" minLength={8} required placeholder="Yeni şifre" autoComplete="new-password" aria-label="Yeni şifre" style={{ flex: 1, minWidth: 180 }} />
          <Submit className="pn-btn pn-btn-main pn-btn-sm">Kaydet</Submit>
        </form>
      ) : null}
      <Msg state={pwState} />
      <Msg state={res} />
    </li>
  );
}
