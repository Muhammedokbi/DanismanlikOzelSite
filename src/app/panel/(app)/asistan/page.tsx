import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { Chat } from "./Chat";

export const metadata: Metadata = { title: "Asistan" };

export default async function Page() {
  await requireAdmin();
  return (
    <div className="pn-page">
      <header className="pn-head">
        <h1>Asistan</h1>
        <p className="pn-sub">Yazarak haber, proje, ödül ve metin ekle ya da değiştir. Hiçbir şey sen &quot;Onayla&quot; demeden kaydedilmez; kaldırılanlar silinmez, gizlenir ya da arşive gider.</p>
      </header>
      <Chat />
    </div>
  );
}
