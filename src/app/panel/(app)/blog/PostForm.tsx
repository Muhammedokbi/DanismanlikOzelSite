"use client";

import { useActionState } from "react";
import { deleteRow, savePost, type Result } from "../actions";
import { ActionButton, ImageInput, Msg, Submit } from "../ui";
import type { Post } from "@/lib/types";

export function PostForm({ p }: { p?: Post }) {
  const [state, action] = useActionState<Result, FormData>(savePost, { ok: false });
  const today = new Date().toISOString().slice(0, 10);
  return (
    <form action={action} className="pn-form">
      <Msg state={state} />
      {p ? <input type="hidden" name="id" value={p.id} /> : null}
      <label className="pn-field"><span>Başlık</span><input name="title" defaultValue={p?.title} required /></label>
      <ImageInput name="image_url" defaultValue={p?.image_url} folder="posts" label="Kapak fotoğrafı" />
      <label className="pn-field"><span>Kısa özet</span><input name="excerpt" defaultValue={p?.excerpt ?? ""} maxLength={400} /></label>
      <label className="pn-field"><span>Yazı</span><textarea name="body" defaultValue={p?.body ?? ""} rows={12} placeholder="Paragrafları boş satırla ayırın." /></label>
      <div className="pn-2col">
        <label className="pn-field"><span>Tarih</span><input name="published_on" type="date" defaultValue={p?.published_on ?? today} /></label>
        <label className="pn-field"><span>Sayfa adresi</span><input name="slug" defaultValue={p?.slug ?? ""} placeholder="Otomatik" /></label>
      </div>
      <label className="pn-switch"><input type="checkbox" name="published" defaultChecked={p ? p.published : true} /><span>Sitede yayında</span></label>
      <div className="pn-sticky-actions">
        <Submit>Kaydet</Submit>
        {p ? <ActionButton className="pn-btn pn-btn-danger" confirm="Yazı silinsin mi?" action={() => deleteRow("posts", p.id, "/panel/blog")}>Sil</ActionButton> : null}
      </div>
    </form>
  );
}
