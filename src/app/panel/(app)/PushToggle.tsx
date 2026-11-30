"use client";

import { useEffect, useState } from "react";
import { savePushSubscription, type Result } from "./actions";
import { Msg } from "./ui";

function b64ToUint8(b64: string) {
  const pad = "=".repeat((4 - (b64.length % 4)) % 4);
  const raw = atob((b64 + pad).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

type State = "unknown" | "unsupported" | "on" | "off" | "denied";

// "Başvuru gelince haber ver" kartı
export function PushToggle() {
  const [state, setState] = useState<State>("unknown");
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<Result>({ ok: false });

  useEffect(() => {
    let cancelled = false;
    const check = async (): Promise<State> => {
      if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) return "unsupported";
      if (Notification.permission === "denied") return "denied";
      const reg = await navigator.serviceWorker.register("/sw.js");
      const sub = await reg.pushManager.getSubscription();
      return sub && Notification.permission === "granted" ? "on" : "off";
    };
    check().then((s) => { if (!cancelled) setState(s); });
    return () => { cancelled = true; };
  }, []);

  async function enable() {
    setBusy(true);
    try {
      const perm = await Notification.requestPermission();
      if (perm !== "granted") {
        setState(perm === "denied" ? "denied" : "off");
        return;
      }
      const reg = await navigator.serviceWorker.register("/sw.js");
      await navigator.serviceWorker.ready;
      const sub =
        (await reg.pushManager.getSubscription()) ??
        (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToUint8(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!) }));
      const r = await savePushSubscription(JSON.stringify(sub));
      setRes(r);
      if (r.ok) setState("on");
    } finally {
      setBusy(false);
    }
  }

  if (state === "unknown") return null;
  return (
    <section className="pn-card">
      <div className="pn-card-head">
        <h2>Başvuru bildirimi</h2>
        {state === "on" ? <span className="pn-pill s-done">Açık</span> : <span className="pn-pill">Kapalı</span>}
      </div>
      {state === "unsupported" ? (
        <p className="pn-muted">Bu tarayıcı bildirim desteklemiyor. iPhone&apos;da önce paneli &quot;Ana Ekrana Ekle&quot; ile uygulama gibi açın.</p>
      ) : state === "denied" ? (
        <p className="pn-muted">Bildirim izni kapalı. Tarayıcı ayarlarından bu site için bildirimlere izin verin.</p>
      ) : (
        <>
          <p className="pn-muted">Yeni başvuru gelince bu telefona anında bildirim gelir.</p>
          <div className="pn-row pn-wrap">
            <button className="pn-btn pn-btn-main" onClick={enable} disabled={busy}>
              {busy ? "Açılıyor…" : state === "on" ? "Deneme bildirimi gönder" : "Bildirimleri aç"}
            </button>
          </div>
        </>
      )}
      <Msg state={res} />
    </section>
  );
}
