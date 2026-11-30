import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/data";
import type { Achievement } from "@/lib/types";
import { AchievementForm } from "../AchievementForm";
import { Flash } from "../../ui";

export const metadata: Metadata = { title: "Başarıyı düzenle" };

export default async function Page({ params, searchParams }: PageProps<"/panel/basarilar/[id]">) {
  const { supabase } = await requireAdmin();
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const [{ data }, s] = await Promise.all([supabase.from("achievements").select("*").eq("id", id).maybeSingle(), getSettings()]);
  if (!data) notFound();
  return (
    <div className="pn-page">
      {sp.yeni ? <Flash text="Gönderi Başarı Duvarı'na eklendi. Başlığı ve kategoriyi kontrol edin." /> : null}
      <header className="pn-head">
        <Link className="pn-back" href="/panel/basarilar">Başarılar</Link>
        <h1>Düzenle</h1>
      </header>
      <AchievementForm a={data as Achievement} categories={s.categories} />
    </div>
  );
}
