"use client";

import { useState } from "react";
import { useToast } from "@/lib/store";

export function NewsletterForm({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const { notify } = useToast();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    if (!valid) {
      setError("Please enter a valid email address.");
      return;
    }
    try {
      const key = "mp_subscribers_v1";
      const list = JSON.parse(window.localStorage.getItem(key) ?? "[]") as string[];
      if (!list.includes(email.trim().toLowerCase())) list.push(email.trim().toLowerCase());
      window.localStorage.setItem(key, JSON.stringify(list));
    } catch {
      /* storage unavailable - still confirm */
    }
    setError("");
    setDone(true);
    notify("You're on the list — welcome to the crunch.");
  }

  if (done) {
    return (
      <p className={`max-w-md text-sm leading-relaxed ${variant === "dark" ? "text-cream/75" : "text-forest/70"}`}>
        You&apos;re in. Look out for first access to new flavours and subscriber-only boxes.{" "}
        <button
          onClick={() => {
            setDone(false);
            setEmail("");
          }}
          className="underline underline-offset-4"
        >
          Add another email
        </button>
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-md">
      <div
        className={`flex items-center gap-2 rounded-full border p-1.5 ${
          variant === "dark" ? "border-cream/25 bg-cream/5" : "border-forest/20 bg-white/60"
        }`}
      >
        <label htmlFor="newsletter-email" className="sr-only">Email address</label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
          placeholder="Your email address"
          className={`min-w-0 flex-1 bg-transparent px-4 text-sm outline-none ${
            variant === "dark" ? "text-cream placeholder:text-cream/40" : "text-charcoal placeholder:text-forest/35"
          }`}
          required
        />
        <button
          type="submit"
          className={`rounded-full px-5 py-2.5 text-[10px] font-bold tracking-[0.16em] uppercase transition ${
            variant === "dark" ? "bg-cream text-forest hover:bg-white" : "bg-forest text-cream hover:bg-forest-deep"
          }`}
        >
          Join
        </button>
      </div>
      {error && <p className="mt-2 pl-4 text-xs text-[#e0a99b]">{error}</p>}
      <p className={`mt-3 pl-4 text-[10px] leading-relaxed ${variant === "dark" ? "text-cream/40" : "text-forest/40"}`}>
        No spam. One email a fortnight. Unsubscribe any time.{" "}
        {variant === "light" && "Signups are captured on this device until an email provider is connected."}
      </p>
    </form>
  );
}
