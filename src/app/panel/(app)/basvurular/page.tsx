import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { waLink } from "@/lib/format";
import type { Application } from "@/lib/types";
import { deleteRow, setApplicationStatus } from "../actions";
import { ActionButton } from "../ui";

export const metadata: Metadata = { title: "Başvurular" };

const LABEL = { new: "Yeni", contacted: "Arandı", done: "Tamamlandı" } as const;

export default async function Page() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("applications").select("*").order("created_at", { ascending: false }).limit(200);
  const items = (data ?? []) as Application[];

  return (
    <div className="pn-page">
      <header className="pn-head"><h1>Başvurular</h1></header>
      {items.length ? (
        <ul className="pn-apps">
          {items.map((a) => {
            const phone = a.phone.replace(/\D/g, "");
            const intl = phone.startsWith("0") ? `9${phone}` : phone.startsWith("90") ? phone : `90${phone}`;
            return (
              <li key={a.id} className="pn-card">
                <div className="pn-card-head">
                  <span className={`pn-pill s-${a.status}`}>{LABEL[a.status]}</span>
                  <small>{new Date(a.created_at).toLocaleString("tr-TR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}</small>
                </div>
                <h2 className="pn-app-name">{a.student_name}{a.grade ? <small> · {a.grade}</small> : null}</h2>
                <dl className="pn-dl">
                  <div><dt>Veli</dt><dd>{a.parent_name}</dd></div>
                  <div><dt>Telefon</dt><dd>{a.phone}</dd></div>
                  {a.email ? <div><dt>E-posta</dt><dd>{a.email}</dd></div> : null}
                  {a.program ? <div><dt>Program</dt><dd>{a.program}</dd></div> : null}
                  {a.message ? <div><dt>Not</dt><dd>{a.message}</dd></div> : null}
                </dl>
                <div className="pn-row pn-wrap">
                  <a className="pn-btn pn-btn-main pn-btn-sm" href={`tel:${phone}`}>Ara</a>
                  <a className="pn-btn pn-btn-wa pn-btn-sm" href={waLink(intl, `Merhaba ${a.parent_name}, mentörlük başvurunuz için yazıyorum.`)} target="_blank" rel="noopener">WhatsApp</a>
                  {a.status !== "contacted" ? <ActionButton className="pn-btn pn-btn-soft pn-btn-sm" action={setApplicationStatus.bind(null, a.id, "contacted")}>Arandı</ActionButton> : null}
                  {a.status !== "done" ? <ActionButton className="pn-btn pn-btn-soft pn-btn-sm" action={setApplicationStatus.bind(null, a.id, "done")}>Tamamlandı</ActionButton> : null}
                  <ActionButton className="pn-btn pn-btn-ghost pn-btn-sm" confirm="Başvuru kalıcı olarak silinsin mi?" action={deleteRow.bind(null, "applications", a.id, "/panel/basvurular")}>Sil</ActionButton>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="pn-card pn-empty-card"><p>Henüz başvuru yok. Yeni başvurular burada ve Özet ekranında görünür.</p></div>
      )}
    </div>
  );
}
