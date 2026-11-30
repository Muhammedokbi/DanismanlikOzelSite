import "server-only";
import * as webpush from "web-push";
import type { PushSubscription } from "web-push";
import { adminClient } from "./supabase/admin";

// Panel uygulamasının açık olduğu telefonlara anlık bildirim gönderir.
type Store = { subs: PushSubscription[] };

function configured() {
  const pub = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const priv = process.env.VAPID_PRIVATE_KEY;
  if (!pub || !priv) return false;
  webpush.setVapidDetails("mailto:iletisim@muzeyyenmerve.com", pub, priv);
  return true;
}

async function load(): Promise<Store> {
  const { data } = await adminClient().from("integrations").select("data").eq("name", "push").maybeSingle();
  return { subs: (data?.data as Store | undefined)?.subs ?? [] };
}

async function save(store: Store) {
  await adminClient().from("integrations").upsert({ name: "push", data: store, updated_at: new Date().toISOString() });
}

export async function addSubscription(sub: PushSubscription) {
  const store = await load();
  if (!store.subs.some((s) => s.endpoint === sub.endpoint)) store.subs.push(sub);
  await save(store);
}

export async function notifyAdmins(payload: { title: string; body: string; url: string }) {
  if (!configured()) return 0;
  const store = await load();
  if (!store.subs.length) return 0;
  const alive: PushSubscription[] = [];
  let sent = 0;
  await Promise.all(
    store.subs.map(async (s) => {
      try {
        await webpush.sendNotification(s, JSON.stringify(payload), { TTL: 86400 });
        alive.push(s);
        sent++;
      } catch (e) {
        const code = (e as { statusCode?: number }).statusCode;
        if (code !== 404 && code !== 410) alive.push(s); // süresi dolanları sil
      }
    }),
  );
  if (alive.length !== store.subs.length) await save({ subs: alive });
  return sent;
}
