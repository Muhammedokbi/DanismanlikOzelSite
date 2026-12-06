import type { Metadata } from "next";
import { listPanelUsers } from "./actions";
import { Users } from "./Users";

export const metadata: Metadata = { title: "Kullanıcılar" };

export default async function Page() {
  const users = await listPanelUsers();
  return (
    <div className="pn-page">
      <header className="pn-head">
        <h1>Kullanıcılar</h1>
        <p className="pn-sub">Panele kimlerin girebildiğini buradan görür, yeni kişi ekler, şifre değiştirir ya da erişimi kaldırırsın.</p>
      </header>
      <Users users={users} />
    </div>
  );
}
