import "server-only";
import { createClient } from "@supabase/supabase-js";
import { SUPABASE_KEY, SUPABASE_URL } from "./env";

// Çerez kullanmayan, sadece herkese açık verileri okuyan istemci.
// "use cache" fonksiyonlarında güvenle kullanılabilir.
export function publicClient() {
  return createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
