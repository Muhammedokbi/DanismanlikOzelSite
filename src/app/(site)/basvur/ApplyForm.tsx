"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState, useEffect, useRef } from "react";
import { submitApplication, type ApplyState } from "./actions";
import { WhatsAppIcon } from "@/components/WhatsApp";

export function ApplyForm({ programs, waHref }: { programs: string[]; waHref: string }) {
  const preset = useSearchParams().get("program") ?? "";
  const [state, action, pending] = useActionState<ApplyState, FormData>(submitApplication, { ok: false });
  const tRef = useRef<HTMLInputElement>(null);
  const errRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => { if (state.error) errRef.current?.focus(); }, [state]);

  if (state.ok) {
    return (
      <div className="done" role="status">
        <h2>Teşekkürler!</h2>
        <p>Başvurunuz bana ulaştı. En kısa sürede sizi arayacağım.</p>
        <div className="actions">
          <a className="btn btn-wa" href={waHref} target="_blank" rel="noopener"><WhatsAppIcon /> WhatsApp&apos;tan yazın</a>
          <Link className="btn btn-alt" href="/basarilar">Başarıları gör</Link>
        </div>
      </div>
    );
  }

  return (
    <form className="form" action={action} onFocusCapture={() => { if (tRef.current && !tRef.current.value) tRef.current.value = String(Date.now()); }}>
      {state.error ? <p ref={errRef} tabIndex={-1} className="form-msg err full" role="alert">{state.error}</p> : null}
      <div className="field">
        <label htmlFor="student_name">Öğrencinin adı</label>
        <input id="student_name" name="student_name" required autoComplete="off" />
      </div>
      <div className="field">
        <label htmlFor="grade">Sınıfı</label>
        <select id="grade" name="grade" defaultValue="">
          <option value="">Seçin</option>
          {["3", "4", "5", "6", "7", "8", "9", "10", "11", "12"].map((g) => <option key={g} value={`${g}. sınıf`}>{g}. sınıf</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="parent_name">Velinin adı</label>
        <input id="parent_name" name="parent_name" required autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="phone">Telefon</label>
        <input id="phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" placeholder="05xx xxx xx xx" />
      </div>
      <div className="field full">
        <label htmlFor="email">E-posta <span className="hint">(isteğe bağlı)</span></label>
        <input id="email" name="email" type="email" autoComplete="email" />
      </div>
      {programs.length ? (
        <div className="field full">
          <label htmlFor="program">İlgilendiğiniz program</label>
          <select id="program" name="program" defaultValue={programs.includes(preset) ? preset : ""}>
            <option value="">Henüz emin değilim</option>
            {programs.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      ) : null}
      <div className="field full">
        <label htmlFor="message">Kısaca öğrenciden bahsedin <span className="hint">(isteğe bağlı)</span></label>
        <textarea id="message" name="message" placeholder="İlgi alanları, katılmak istediği yarışma…" />
      </div>
      <label className="check full">
        <input type="checkbox" name="kvkk" required />
        <span><Link href="/kvkk" target="_blank">KVKK aydınlatma metnini</Link> okudum, onaylıyorum.</span>
      </label>
      <label className="check full">
        <input type="checkbox" name="parent" required />
        <span>Öğrencinin velisiyim ya da velinin izniyle başvuruyorum.</span>
      </label>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <input ref={tRef} type="hidden" name="t" defaultValue="" />
      <div className="full">
        <button className="btn btn-main" type="submit" disabled={pending}>{pending ? "Gönderiliyor…" : "Başvuruyu gönder"}</button>
      </div>
    </form>
  );
}
