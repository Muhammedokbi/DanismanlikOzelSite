"use client";

import { useActionState } from "react";
import { deleteRow, saveProgram, type Result } from "../actions";
import { ActionButton, ImageInput, Msg, Submit } from "../ui";
import type { Program } from "@/lib/types";

export function ProgramForm({ p }: { p?: Program }) {
  const [state, action] = useActionState<Result, FormData>(saveProgram, { ok: false });
  return (
    <form action={action} className="pn-form">
      <Msg state={state} />
      {p ? <input type="hidden" name="id" value={p.id} /> : null}
      <label className="pn-field"><span>Program adı</span><input name="title" defaultValue={p?.title} required placeholder="Örn. Genç Girişimci Mentörlüğü" /></label>
      <label className="pn-field"><span>Kimler için?</span><input name="for_whom" defaultValue={p?.for_whom ?? ""} placeholder="Örn. 5-8. sınıf öğrencileri" /></label>
      <label className="pn-field"><span>Nasıl?</span><input name="how" defaultValue={p?.how ?? ""} placeholder="Örn. Haftada 1 saat birebir online" /></label>
      <label className="pn-field"><span>Ne kadar sürer?</span><input name="duration" defaultValue={p?.duration ?? ""} placeholder="Örn. 4 ay" /></label>
      <label className="pn-field"><span>Kısa açıklama</span><input name="summary" defaultValue={p?.summary ?? ""} maxLength={400} /></label>
      <label className="pn-field"><span>Ayrıntılar</span><textarea name="body" defaultValue={p?.body ?? ""} rows={6} placeholder="Paragrafları boş satırla ayırın." /></label>
      <ImageInput name="image_url" defaultValue={p?.image_url} folder="programs" />
      <div className="pn-2col">
        <label className="pn-field"><span>Sıra</span><input name="sort" type="number" inputMode="numeric" defaultValue={p?.sort ?? 0} /></label>
        <label className="pn-field"><span>Sayfa adresi</span><input name="slug" defaultValue={p?.slug ?? ""} placeholder="Otomatik" /></label>
      </div>
      <label className="pn-switch"><input type="checkbox" name="published" defaultChecked={p ? p.published : true} /><span>Sitede yayında</span></label>
      <div className="pn-sticky-actions">
        <Submit>Kaydet</Submit>
        {p ? <ActionButton className="pn-btn pn-btn-danger" confirm="Program silinsin mi?" action={() => deleteRow("programs", p.id, "/panel/programlar")}>Sil</ActionButton> : null}
      </div>
    </form>
  );
}
