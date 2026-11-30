import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import type { Program } from "@/lib/types";
import { ProgramForm } from "../ProgramForm";

export const metadata: Metadata = { title: "Programı düzenle" };

export default async function Page({ params }: PageProps<"/panel/programlar/[id]">) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  const { data } = await supabase.from("programs").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  return (
    <div className="pn-page">
      <header className="pn-head"><Link className="pn-back" href="/panel/programlar">Programlar</Link><h1>Düzenle</h1></header>
      <ProgramForm p={data as Program} />
    </div>
  );
}
