"use client";

import { useCurrency } from "@/lib/store";
import { currencyRates, type CurrencyCode } from "@/lib/products";

export function CurrencySelect({ compact = false, light = false }: { compact?: boolean; light?: boolean }) {
  const { code, setCode } = useCurrency();

  return (
    <label className={`relative inline-flex items-center ${light ? "text-cream/80" : "text-forest/70"}`}>
      <span className="sr-only">Display currency</span>
      <select
        value={code}
        onChange={(e) => setCode(e.target.value as CurrencyCode)}
        className={`cursor-pointer appearance-none rounded-full border bg-transparent py-1.5 pr-6 pl-3 text-[11px] font-semibold tracking-[0.12em] uppercase outline-none transition-colors ${
          light ? "border-cream/25 hover:border-cream/60" : "border-forest/20 hover:border-forest/50"
        } ${compact ? "" : "min-w-[5rem]"}`}
      >
        {currencyRates.map((c) => (
          <option key={c.code} value={c.code} className="text-charcoal">
            {c.code} {c.symbol.trim()}
          </option>
        ))}
      </select>
      <svg width="9" height="9" viewBox="0 0 10 10" className="pointer-events-none absolute right-2.5" aria-hidden="true">
        <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    </label>
  );
}
