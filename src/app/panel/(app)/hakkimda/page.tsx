import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import type { AboutItem } from "@/lib/types";
import { AboutItemForm } from "./AboutItemForm";

export const metadata: Metadata = { title: "Hakkımda" };

const GROUPS: { kind: AboutItem["kind"]; title: string }[] = [
  { kind: "award", title: "Ödüller" },
  { kind: "timeline", title: "Özgeçmiş" },
  { kind: "press", title: "Basında" },
];

export default async function Page() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("about_items").select("*").order("sort").order("year", { ascending: false });
  const items = (data ?? []) as AboutItem[];
  return (
    <div className="pn-page">
      <header className="pn-head">
        <h1>Hakkımda</h1>
        <p className="pn-sub">Tanıtım yazısı ve fotoğraf <Link href="/panel/ayarlar?sekme=metinler">Görünüm ve metinler</Link> bölümünde.</p>
      </header>
      {GROUPS.map((g) => (
        <section key={g.kind} className="pn-card">
          <div className="pn-card-head"><h2>{g.title}</h2></div>
          <ul className="pn-items pn-items-flat">
            {items.filter((i) => i.kind === g.kind).map((i) => <li key={i.id}><AboutItemForm item={i} /></li>)}
          </ul>
          <AboutItemForm kind={g.kind} />
        </section>
      ))}
    </div>
  );
}
