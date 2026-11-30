import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/data";
import { AchievementForm } from "../AchievementForm";

export const metadata: Metadata = { title: "Yeni başarı" };

export default async function Page() {
  await requireAdmin();
  const s = await getSettings();
  return (
    <div className="pn-page">
      <header className="pn-head">
        <Link className="pn-back" href="/panel/basarilar">Başarılar</Link>
        <h1>Yeni başarı</h1>
      </header>
      <AchievementForm categories={s.categories} />
    </div>
  );
}
