import type { Metadata } from "next";
import { PasswordForm } from "./PasswordForm";

export const metadata: Metadata = { title: "Şifre belirle" };

export default function Page() {
  return (
    <main className="pn-login">
      <div className="pn-login-card">
        <p className="pn-hand">Hoş geldin</p>
        <h1>Şifreni belirle</h1>
        <p className="pn-muted">En az 10 karakter. Bundan sonra panele bu şifreyle gireceksin.</p>
        <PasswordForm />
      </div>
    </main>
  );
}
