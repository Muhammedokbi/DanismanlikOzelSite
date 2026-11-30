"use client";

import { useActionState, useState } from "react";
import { deleteRow, saveAboutItem, type Result } from "../actions";
import { ActionButton, Msg, Submit } from "../ui";
import type { AboutItem } from "@/lib/types";

const KINDS = [
  { v: "award", l: "Ödül" },
  { v: "timeline", l: "Özgeçmiş" },
  { v: "press", l: "Basında" },
];

export function AboutItemForm({ item, kind }: { item?: AboutItem; kind?: AboutItem["kind"] }) {
  const [open, setOpen] = useState(!item ? false : false);
  const [state, action] = useActionState<Result, FormData>(async (p, f) => {
    const r = await saveAboutItem(p, f);
    if (r.ok) setOpen(false);
    return r;
  }, { ok: false });

  if (!open) {
    return item ? (
      <button type="button" className="pn-item pn-item-btn" onClick={() => setOpen(true)}>
        <span className="pn-grow"><b>{item.title}</b><small>{[item.year, item.detail].filter(Boolean).join(" · ")}</small></span>
        <span className="pn-muted">Düzenle</span>
      </button>
    ) : (
      <button type="button" className="pn-btn pn-btn-soft" onClick={() => setOpen(true)}>+ Ekle</button>
    );
  }

  return (
    <form action={action} className="pn-form pn-form-tight pn-inline-form">
      <Msg state={state} />
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <fieldset className="pn-field">
        <legend>Tür</legend>
        <div className="pn-chips">
          {KINDS.map((k) => (
            <label key={k.v} className="pn-chip"><input type="radio" name="kind" value={k.v} defaultChecked={(item?.kind ?? kind ?? "award") === k.v} /><span>{k.l}</span></label>
          ))}
        </div>
      </fieldset>
      <div className="pn-2col">
        <label className="pn-field"><span>Yıl</span><input name="year" defaultValue={item?.year ?? ""} placeholder="2025" /></label>
        <label className="pn-field"><span>Sıra</span><input name="sort" type="number" inputMode="numeric" defaultValue={item?.sort ?? 0} /></label>
      </div>
      <label className="pn-field"><span>Başlık</span><input name="title" defaultValue={item?.title} required /></label>
      <label className="pn-field"><span>Açıklama</span><input name="detail" defaultValue={item?.detail ?? ""} /></label>
      <label className="pn-field"><span>Bağlantı <small>(basın haberi için)</small></span><input name="url" type="url" defaultValue={item?.url ?? ""} /></label>
      <div className="pn-row pn-wrap">
        <Submit>Kaydet</Submit>
        <button type="button" className="pn-btn pn-btn-ghost" onClick={() => setOpen(false)}>Vazgeç</button>
        {item ? <ActionButton className="pn-btn pn-btn-danger" confirm="Silinsin mi?" action={() => deleteRow("about_items", item.id, "/panel/hakkimda")}>Sil</ActionButton> : null}
      </div>
    </form>
  );
}
