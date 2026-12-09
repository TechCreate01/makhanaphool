"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function WelcomePopup() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.localStorage.getItem("mp_welcome_seen") === "1";
    } catch {
      seen = true;
    }
    if (seen) return;
    const timer = window.setTimeout(() => setOpen(true), 4500);
    return () => window.clearTimeout(timer);
  }, []);

  function dismiss() {
    setOpen(false);
    try {
      window.localStorage.setItem("mp_welcome_seen", "1");
    } catch {
      /* ignore */
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[88] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label="Welcome offer">
      <button className="absolute inset-0 bg-forest-deep/45 backdrop-blur-sm" onClick={dismiss} aria-label="Dismiss offer" tabIndex={-1} />
      <div className="animate-rise relative w-full max-w-md overflow-hidden rounded-2xl bg-cream shadow-2xl">
        <div className="relative h-32 overflow-hidden bg-forest">
          <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-90">
            {["#e6b7b0", "#d2683f", "#e6d7b8", "#93a86a"].map((c) => (
              <span key={c} className="h-20 w-2.5 rotate-[12deg] rounded-full" style={{ background: c }} />
            ))}
          </div>
          <p className="absolute bottom-3 left-5 text-[9px] font-bold tracking-[0.24em] text-cream/70 uppercase">
            Launch offer
          </p>
        </div>
        <div className="p-7">
          <h2 className="font-display text-3xl leading-[1.05] font-bold tracking-tight">
            Your first crunch,
            <br /> 10% off.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-forest/65">
            Join the list for first access to new flavours, small-batch drops and subscriber-only boxes.
          </p>
          <button
            onClick={() => {
              navigator.clipboard?.writeText("WELCOME10").then(
                () => setCopied(true),
                () => setCopied(false),
              );
            }}
            className="mt-5 flex w-full items-center justify-between rounded-xl border border-dashed border-forest/30 bg-paper px-4 py-3 text-left transition hover:border-forest/60"
          >
            <span className="font-display text-lg font-bold tracking-[0.12em]">WELCOME10</span>
            <span className="text-[10px] font-bold tracking-[0.14em] text-forest/45 uppercase">
              {copied ? "Copied" : "Copy code"}
            </span>
          </button>
          <Link href="/shop" onClick={dismiss} className="btn btn-primary mt-4 w-full">
            Shop all flavours
          </Link>
          <button onClick={dismiss} className="mt-3 w-full text-center text-[10px] font-semibold tracking-[0.16em] text-forest/40 uppercase hover:text-forest">
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
