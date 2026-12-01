import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { deleteComment, setCommentStatus } from "../actions";
import { ActionButton } from "../ui";

export const metadata: Metadata = { title: "Yorumlar" };

type Comment = { id: string; name: string; role: string | null; contact?: string | null; text: string; status: "pending" | "approved" | "rejected"; ai_verdict: string | null; ai_reason: string | null; created_at: string };

const AI_LABEL: Record<string, { t: string; c: string }> = {
  uygun: { t: "Kontrol: uygun", c: "s-done" },
  incele: { t: "Kontrol: incele", c: "s-contacted" },
  uygunsuz: { t: "Kontrol: uygunsuz", c: "s-bad" },
};

export default async function Page() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("comments").select("*").order("created_at", { ascending: false }).limit(200);
  const items = (data ?? []) as Comment[];
  const pending = items.filter((c) => c.status === "pending");
  const others = items.filter((c) => c.status !== "pending");

  return (
    <div className="pn-page">
      <header className="pn-head">
        <h1>Yorumlar</h1>
        <p className="pn-sub">Veliler siteden yorum yazar (<a href="/yorum" target="_blank" rel="noopener">yorum formu</a>). Otomatik ön kontrol yapılır, sen onaylayınca ana sayfada yayınlanır.</p>
      </header>
      {error ? <p className="pn-alert">Yorum tablosu henüz kurulmamış. 002_yorum_haber.sql dosyasını Supabase&apos;de çalıştır.</p> : null}

      <section className="pn-card">
        <div className="pn-card-head"><h2>Onay bekleyen</h2><span className="pn-pill s-new">{pending.length}</span></div>
        {pending.length ? <List items={pending} /> : <p className="pn-empty">Bekleyen yorum yok.</p>}
      </section>

      {others.length ? (
        <section className="pn-card">
          <div className="pn-card-head"><h2>Yayında ve reddedilen</h2></div>
          <List items={others} />
        </section>
      ) : null}
    </div>
  );
}

function List({ items }: { items: Comment[] }) {
  return (
    <ul className="pn-list pn-comments">
      {items.map((c) => {
        const ai = c.ai_verdict ? AI_LABEL[c.ai_verdict] : null;
        return (
          <li key={c.id}>
            <div className="pn-card-head">
              <b>{c.name}{c.role ? <small className="pn-muted"> · {c.role}</small> : null}</b>
              <small className="pn-muted">{new Date(c.created_at).toLocaleDateString("tr-TR", { day: "numeric", month: "short" })}</small>
            </div>
            <p className="pn-comment-text">{c.text}</p>
            {c.contact ? (
              <p className="pn-muted">İletişim (gizli): <a href={c.contact.includes("@") ? `mailto:${c.contact}` : `tel:${c.contact.replace(/[^\d+]/g, "")}`}>{c.contact}</a></p>
            ) : null}
            {ai ? <p className="pn-row pn-wrap"><span className={`pn-pill ${ai.c}`}>{ai.t}</span>{c.ai_reason ? <small className="pn-muted">{c.ai_reason}</small> : null}</p> : null}
            <div className="pn-row pn-wrap">
              {c.status !== "approved" ? <ActionButton className="pn-btn pn-btn-main pn-btn-sm" action={setCommentStatus.bind(null, c.id, "approved")}>Onayla ve yayınla</ActionButton> : <span className="pn-pill s-done">Yayında</span>}
              {c.status !== "rejected" ? <ActionButton className="pn-btn pn-btn-soft pn-btn-sm" action={setCommentStatus.bind(null, c.id, "rejected")}>{c.status === "approved" ? "Yayından kaldır" : "Reddet"}</ActionButton> : <span className="pn-pill">Reddedildi</span>}
              <ActionButton className="pn-btn pn-btn-ghost pn-btn-sm" confirm="Yorum kalıcı olarak silinsin mi?" action={deleteComment.bind(null, c.id)}>Sil</ActionButton>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
