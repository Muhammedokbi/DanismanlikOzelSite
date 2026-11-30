// Panel hesabını şifresiz oluşturur, yönetici yapar ve tek kullanımlık
// "şifreni belirle" bağlantısı üretir (yaklaşık 1 saat geçerli).
// Kullanım:  node scripts/invite-admin.mjs ornek@mail.com https://site-adresi
import { createClient } from "@supabase/supabase-js";

process.loadEnvFile(".env.local");
const [email, site] = process.argv.slice(2);
if (!email || !site) {
  console.error("Kullanım: node scripts/invite-admin.mjs e-posta https://site-adresi");
  process.exit(1);
}
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });

const { data: list } = await db.auth.admin.listUsers({ perPage: 1000 });
let user = list?.users.find((u) => u.email?.toLowerCase() === email.toLowerCase());
if (!user) {
  const { data, error } = await db.auth.admin.createUser({ email, email_confirm: true });
  if (error) throw error;
  user = data.user;
}
const { error: e2 } = await db.from("admins").upsert({ user_id: user.id });
if (e2) throw e2;

const { data: link, error: e3 } = await db.auth.admin.generateLink({ type: "recovery", email });
if (e3) throw e3;
const url = new URL("/auth/confirm", site);
url.searchParams.set("token_hash", link.properties.hashed_token);
url.searchParams.set("type", "recovery");
url.searchParams.set("next", "/panel/sifre");
console.log(url.toString());
