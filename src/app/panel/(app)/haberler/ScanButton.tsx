"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { runNewsScanNow, type Result } from "../actions";
import { Msg } from "../ui";

export function ScanButton() {
  const [pending, start] = useTransition();
  const [res, setRes] = useState<Result>({ ok: false });
  const router = useRouter();
  return (
    <div className="pn-row pn-wrap">
      <button
        className="pn-btn pn-btn-main"
        disabled={pending}
        onClick={() =>
          start(async () => {
            setRes(await runNewsScanNow());
            router.refresh();
          })
        }
      >
        {pending ? "Taranıyor… (1-2 dk)" : "Şimdi tara"}
      </button>
      <Msg state={res} />
    </div>
  );
}
