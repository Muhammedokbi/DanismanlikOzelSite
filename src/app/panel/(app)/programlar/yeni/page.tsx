import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { ProgramForm } from "../ProgramForm";

export const metadata: Metadata = { title: "Yeni program" };

export default async function Page() {
  await requireAdmin();
  return (
    <div className="pn-page">
      <header className="pn-head"><Link className="pn-back" href="/panel/programlar">Programlar</Link><h1>Yeni program</h1></header>
      <ProgramForm />
    </div>
  );
}
