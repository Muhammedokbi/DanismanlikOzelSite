// Panel giriş hesabını oluşturur ve yönetici yapar.
// Kullanım:  node scripts/create-admin.mjs ornek@mail.com
// Şifreyi komut sorduğunda siz yazarsınız; hiçbir yere kaydedilmez.
import { createClient } from "@supabase/supabase-js";
import { createInterface } from "node:readline/promises";

process.loadEnvFile(".env.local");
const email = process.argv[2];
if (!email) {
  console.error("Kullanım: node scripts/create-admin.mjs e-posta@adresi.com");
  process.exit(1);
}

const rl = createInterface({ input: process.stdin, output: process.stdout });
const password = await rl.question("Panel şifresi (en az 10 karakter): ");
rl.close();
if (password.length < 10) {
  console.error("Şifre en az 10 karakter olmalı.");
  process.exit(1);
}

const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });

let userId;
const { data: created, error } = await db.auth.admin.createUser({ email, password, email_confirm: true });
if (error) {
  // Kullanıcı zaten varsa şifresini güncelle
  const { data: list } = await db.auth.admin.listUsers({ perPage: 1000 });
  const existing = list?.users.find((u) => u.email?.toLowerCase() === email.toLowerCase());
  if (!existing) {
    console.error("Hesap oluşturulamadı:", error.message);
    process.exit(1);
  }
  await db.auth.admin.updateUserById(existing.id, { password });
  userId = existing.id;
  console.log("Hesap zaten vardı, şifresi güncellendi.");
} else {
  userId = created.user.id;
  console.log("Hesap oluşturuldu.");
}

const { error: e2 } = await db.from("admins").upsert({ user_id: userId });
if (e2) {
  console.error("Yönetici yapılamadı:", e2.message);
  process.exit(1);
}
console.log(`✓ ${email} artık panele girebilir: /panel`);
