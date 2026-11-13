"use client";

import { useEffect, useRef, useState } from "react";
import { copyEmail } from "@/lib/clipboard";

export function CopyEmailButton({ email, labels }: { email: string; labels: { copy: string; copying: string; copied: string; copyError: string; nojs: string } }) {
  const [state, setState] = useState<"idle" | "busy" | "copied" | "manual">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const pending = useRef(false);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    if (pending.current) return;
    pending.current = true;
    clearTimeout(timer.current);
    setState("busy");
    const result = await copyEmail(email, navigator.clipboard);
    pending.current = false;
    setState(result);
    if (result === "copied") timer.current = setTimeout(() => setState("idle"), 3000);
  }
  return <div className="copy-email" data-state={state}><button type="button" className="button secondary copy-email-button" onClick={copy} aria-disabled={state === "busy"} aria-busy={state === "busy"}>{state === "busy" ? labels.copying : labels.copy}<span aria-hidden="true">{state === "copied" ? "✓" : "⧉"}</span></button><p role="status" aria-live="polite" aria-atomic="true" className="copy-status">{state === "copied" ? labels.copied : state === "manual" ? labels.copyError : ""}</p><noscript><style>{".copy-email-button{display:none!important}"}</style><p>{labels.nojs}</p></noscript></div>;
}
