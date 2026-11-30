import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { mergeSettings } from "@/lib/defaults";
import type { Settings } from "@/lib/types";
import { SettingsEditor } from "./SettingsEditor";

export const metadata: Metadata = { title: "Görünüm ve metinler" };

export default async function Page({ searchParams }: PageProps<"/panel/ayarlar">) {
  const { supabase } = await requireAdmin();
  const [{ data }, sp] = await Promise.all([supabase.from("settings").select("data").eq("id", 1).maybeSingle(), searchParams]);
  const settings = mergeSettings((data?.data as Partial<Settings>) ?? null);
  return (
    <div className="pn-page">
      <header className="pn-head"><h1>Görünüm ve metinler</h1></header>
      <SettingsEditor initial={settings} tab={typeof sp.sekme === "string" ? sp.sekme : undefined} newProject={sp.yeni === "1"} />
    </div>
  );
}
