import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Giriş" };

export default function Page({ searchParams }: PageProps<"/panel/giris">) {
  return (
    <main className="pn-login">
      <div className="pn-login-card">
        <p className="pn-hand">Merhaba Merve</p>
        <h1>Panele giriş</h1>
        <Suspense fallback={<LoginForm />}>
          <Notice searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

async function Notice({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  return <LoginForm notice={sp.hata === "yetki" ? "Bu hesabın panel yetkisi yok." : sp.hata === "baglanti" ? "Bağlantının süresi dolmuş ya da kullanılmış. Yeni bağlantı isteyin." : undefined} />;
}
