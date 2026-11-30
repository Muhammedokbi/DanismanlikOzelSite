import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import { signOut } from "../giris/actions";
import { PanelNav } from "./PanelNav";

export default function PanelLayout({ children }: LayoutProps<"/panel">) {
  return (
    <Suspense fallback={<div className="pn-loading" aria-busy="true">Yükleniyor…</div>}>
      <Gate>{children}</Gate>
    </Suspense>
  );
}

async function Gate({ children }: { children: React.ReactNode }) {
  const { supabase } = await requireAdmin();
  const [apps, social] = await Promise.all([
    supabase.from("applications").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("social_posts").select("id", { count: "exact", head: true }).eq("status", "new"),
  ]);
  const badges = { "/panel/basvurular": apps.count ?? 0, "/panel/sosyal": social.count ?? 0 };
  return (
    <div className="pn-shell">
      <PanelNav
        badges={badges}
        signOut={
          <form action={signOut}>
            <button className="pn-link-btn">Çıkış yap</button>
          </form>
        }
      />
      <div className="pn-main">{children}</div>
    </div>
  );
}
