import type { Metadata } from "next";
import Link from "next/link";
import { signOut } from "../../giris/actions";
import { extraLinks, Icon } from "../nav-data";

export const metadata: Metadata = { title: "Daha" };

export default function Page() {
  return (
    <div className="pn-page">
      <header className="pn-head"><h1>Daha</h1></header>
      <ul className="pn-menu">
        {extraLinks.map((l) => (
          <li key={l.href}><Link href={l.href}><Icon name={l.icon} /><span>{l.label}</span></Link></li>
        ))}
        <li><a href="/" target="_blank" rel="noopener"><Icon name="home" /><span>Siteyi aç</span></a></li>
      </ul>

      <section className="pn-card" id="instagram">
        <div className="pn-card-head"><h2>Instagram nasıl bağlanır?</h2></div>
        <ol className="pn-steps">
          <li>Instagram uygulamasında Ayarlar &gt; Hesap türü bölümünden hesabı <b>İçerik Üretici</b> ya da <b>İşletme</b> yapın.</li>
          <li>developers.facebook.com adresinde bir uygulama oluşturun ve &quot;Instagram API with Instagram Login&quot; ürününü ekleyin.</li>
          <li>&quot;Generate access tokens&quot; bölümünde hesabınızı ekleyip anahtarı kopyalayın.</li>
          <li>Anahtarı <Link href="/panel/sosyal">Gelenler</Link> ekranına yapıştırın. Anahtar otomatik yenilenir.</li>
        </ol>
      </section>

      <form action={signOut}><button className="pn-btn pn-btn-ghost pn-btn-block">Çıkış yap</button></form>
    </div>
  );
}
