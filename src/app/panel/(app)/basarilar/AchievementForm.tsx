"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { deleteRow, saveAchievement, type Result } from "../actions";
import { ActionButton, ImageInput, Msg, Submit } from "../ui";
import type { Achievement } from "@/lib/types";

export function AchievementForm({ a, categories }: { a?: Achievement; categories: string[] }) {
  const [state, action] = useActionState<Result, FormData>(saveAchievement, { ok: false });
  const [more, setMore] = useState(Boolean(a?.body || a?.summary || a?.source_url));
  const today = new Date().toISOString().slice(0, 10);
  const cats = a && !categories.includes(a.category) ? [a.category, ...categories] : categories;

  return (
    <form action={action} className="pn-form">
      <Msg state={state} />
      {a ? <input type="hidden" name="id" value={a.id} /> : null}

      <ImageInput name="image_url" defaultValue={a?.image_url} folder="achievements" />

      <label className="pn-field">
        <span>Başlık</span>
        <input name="title" defaultValue={a?.title} required placeholder="Örn. TEKNOFEST Türkiye üçüncülüğü" autoComplete="off" />
      </label>

      <fieldset className="pn-field">
        <legend>Kategori</legend>
        <div className="pn-chips">
          {cats.map((c, i) => (
            <label key={c} className="pn-chip">
              <input type="radio" name="category" value={c} defaultChecked={a ? a.category === c : i === 0} />
              <span>{c}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="pn-2col">
        <label className="pn-field">
          <span>Öğrenci <small>(veli izniyle)</small></span>
          <input name="student" defaultValue={a?.student ?? ""} placeholder="Örn. Elif Y., 7. sınıf" autoComplete="off" />
        </label>
        <label className="pn-field">
          <span>Tarih</span>
          <input name="happened_on" type="date" defaultValue={a?.happened_on ?? today} />
        </label>
      </div>

      {more ? (
        <>
          <label className="pn-field">
            <span>Kısa özet <small>(bir cümle)</small></span>
            <input name="summary" defaultValue={a?.summary ?? ""} maxLength={400} />
          </label>
          <label className="pn-field">
            <span>Hikâyesi</span>
            <textarea name="body" defaultValue={a?.body ?? ""} rows={6} placeholder="Paragrafları boş satırla ayırın." />
          </label>
          <label className="pn-field">
            <span>Kaynak bağlantısı <small>(Instagram, LinkedIn, haber)</small></span>
            <input name="source_url" type="url" defaultValue={a?.source_url ?? ""} inputMode="url" />
          </label>
          <label className="pn-field">
            <span>Sayfa adresi</span>
            <input name="slug" defaultValue={a?.slug ?? ""} placeholder="Boş bırakırsanız başlıktan oluşur" />
          </label>
        </>
      ) : (
        <button type="button" className="pn-link-btn" onClick={() => setMore(true)}>+ Özet, hikâye ve kaynak ekle</button>
      )}

      <label className="pn-switch">
        <input type="checkbox" name="featured" defaultChecked={a?.featured} />
        <span>Öne çıkar</span>
      </label>
      <label className="pn-switch">
        <input type="checkbox" name="published" defaultChecked={a ? a.published : true} />
        <span>Sitede yayında</span>
      </label>

      <div className="pn-sticky-actions">
        <Submit>{a ? "Kaydet" : "Yayınla"}</Submit>
        {a ? (
          <>
            <Link className="pn-btn pn-btn-ghost" href={`/basarilar/${a.slug}`} target="_blank">Sitede gör</Link>
            <ActionButton className="pn-btn pn-btn-danger" confirm="Bu başarı silinsin mi? Geri alınamaz." action={() => deleteRow("achievements", a.id, "/panel/basarilar")}>Sil</ActionButton>
          </>
        ) : null}
      </div>
    </form>
  );
}
