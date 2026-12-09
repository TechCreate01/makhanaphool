"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { products } from "@/lib/products";
import { useCart, useCurrency, useToast } from "@/lib/store";
import Image from "next/image";
import { asset } from "@/lib/site";
import { Pouch } from "./pouch";

const boxOptions = [
  { size: 4, price: 32, name: "4-Pack Discovery Box", note: "A tight, well-edited introduction" },
  { size: 6, price: 45, name: "6-Pack Variety Box", note: "The one most people order" },
  { size: 10, price: 68, name: "10-Pack Ultimate Box", note: "The whole library, once" },
];

export function BoxBuilder() {
  const [size, setSize] = useState(6);
  const [selection, setSelection] = useState<Record<string, number>>({});
  const { format } = useCurrency();
  const cart = useCart();
  const { notify } = useToast();

  const option = boxOptions.find((b) => b.size === size) ?? boxOptions[1];
  const selectedCount = useMemo(
    () => Object.values(selection).reduce((a, b) => a + b, 0),
    [selection],
  );
  const remaining = size - selectedCount;
  const full = remaining === 0;

  const retail = useMemo(
    () =>
      Object.entries(selection).reduce((sum, [slug, qty]) => {
        const p = products.find((x) => x.slug === slug);
        return sum + (p?.prices?.["80g"] ?? 0) * qty;
      }, 0),
    [selection],
  );

  function add(slug: string) {
    if (selectedCount >= size) {
      notify(`Your box is full — remove a pack to swap flavours.`, "error");
      return;
    }
    setSelection((prev) => ({ ...prev, [slug]: (prev[slug] ?? 0) + 1 }));
  }

  function remove(slug: string) {
    setSelection((prev) => {
      const next = { ...prev };
      if (!next[slug]) return prev;
      next[slug] -= 1;
      if (next[slug] <= 0) delete next[slug];
      return next;
    });
  }

  function changeSize(nextSize: number) {
    setSize(nextSize);
    const total = Object.values(selection).reduce((a, b) => a + b, 0);
    if (total > nextSize) {
      // Trim the selection down to the new box size, newest flavour last.
      const entries = Object.entries(selection);
      let budget = nextSize;
      const trimmed: Record<string, number> = {};
      for (const [slug, qty] of entries) {
        if (budget <= 0) break;
        const take = Math.min(qty, budget);
        if (take > 0) trimmed[slug] = take;
        budget -= take;
      }
      setSelection(trimmed);
    }
  }

  function addBoxToCart() {
    if (!full) {
      notify(`Add ${remaining} more pack${remaining === 1 ? "" : "s"} to complete your box.`, "error");
      return;
    }
    const contents = Object.entries(selection).flatMap(([slug, qty]) => {
      const p = products.find((x) => x.slug === slug);
      return p ? Array.from({ length: qty }, () => p.name) : [];
    });
    cart.addItem({
      key: `custom-box-${Date.now()}`,
      slug: "custom-box",
      name: option.name,
      size: `${size} × 80g`,
      unitPrice: option.price,
      kind: "custom",
      meta: "Build your own",
      contents,
      color: { base: "#d9d2b8", deep: "#6c7a4d", tint: "#f0f2e9" },
    });
    notify(`${option.name} added to basket`);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
      <div>
        <fieldset>
          <legend className="eyebrow text-forest/45">1 — Choose your box</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {boxOptions.map((b) => (
              <button
                key={b.size}
                onClick={() => changeSize(b.size)}
                aria-pressed={size === b.size}
                className={`rounded-2xl border p-5 text-left transition-all ${
                  size === b.size
                    ? "border-forest bg-forest text-cream shadow-lg"
                    : "hairline bg-paper hover:border-forest/35"
                }`}
              >
                <span className="flex items-center justify-between">
                  <span className={`font-display text-3xl font-bold ${size === b.size ? "text-cream" : "text-forest"}`}>{b.size}</span>
                  <span className={`text-[9px] font-bold tracking-[0.14em] uppercase ${size === b.size ? "text-cream/50" : "text-forest/35"}`}>
                    packs
                  </span>
                </span>
                <span className={`mt-3 block text-[12px] font-semibold ${size === b.size ? "text-cream" : "text-forest"}`}>{b.name}</span>
                <span className={`mt-1 block text-[10.5px] leading-relaxed ${size === b.size ? "text-cream/55" : "text-forest/45"}`}>{b.note}</span>
                <span className={`mt-3 block text-[11px] font-bold ${size === b.size ? "text-gold" : "text-forest/60"}`}>
                  {format(b.price)} · {format(b.price / b.size)}/pack
                </span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <legend className="eyebrow text-forest/45">2 — Fill it with flavour</legend>
            <p className={`text-[11px] font-semibold ${full ? "text-olive" : "text-forest/45"}`}>
              {full ? "Box complete" : `${remaining} slot${remaining === 1 ? "" : "s"} remaining`}
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {products.map((p) => {
              const qty = selection[p.slug] ?? 0;
              return (
                <div
                  key={p.slug}
                  className={`relative flex flex-col overflow-hidden rounded-xl border transition ${
                    qty > 0 ? "border-forest bg-paper" : "hairline bg-paper/60"
                  }`}
                >
                  <div className="relative grid h-32 place-items-center p-3" style={{ background: p.color.tint }}>
                    {p.image ? (
                      <Image src={asset(p.image)} alt={p.name} fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-contain p-2" />
                    ) : (
                      <Pouch name={p.name} color={p.color} weight="" intensity={p.intensity} className="h-28 w-auto translate-y-2" />
                    )}
                    {qty > 0 && (
                      <span className="absolute top-2 right-2 grid h-6 min-w-6 place-items-center rounded-full bg-forest px-1.5 text-[10px] font-bold text-cream">
                        {qty}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-3">
                    <Link href={`/product/${p.slug}`} className="text-[12px] font-semibold leading-tight hover:underline">
                      {p.name}
                    </Link>
                    <p className="mt-0.5 text-[10px] text-forest/40">80g · {format(p.prices?.["80g"] ?? 0)}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[9px] font-semibold tracking-[0.08em] text-forest/35 uppercase">
                        {p.intensity ? `Heat ${p.intensity}/5` : "Seasonal"}
                      </span>
                      <div className="inline-flex items-center rounded-full border hairline">
                        <button
                          onClick={() => remove(p.slug)}
                          disabled={qty === 0}
                          className="px-2 py-0.5 text-forest/50 disabled:opacity-25 hover:text-forest"
                          aria-label={`Remove one ${p.name}`}
                        >
                          −
                        </button>
                        <button
                          onClick={() => add(p.slug)}
                          className="px-2 py-0.5 text-forest/50 hover:text-forest disabled:opacity-25"
                          disabled={full}
                          aria-label={`Add one ${p.name}`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </fieldset>
      </div>

      {/* Summary */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="overflow-hidden rounded-2xl border hairline bg-paper">
          <div className="flex items-center justify-between bg-forest px-5 py-4 text-cream">
            <div>
              <p className="text-[9px] font-bold tracking-[0.18em] text-cream/50 uppercase">Your box</p>
              <p className="mt-1 font-display text-lg font-bold">{option.name}</p>
            </div>
            <div className="grid h-10 w-10 place-items-center rounded-full border border-cream/25">
              <span className="font-display text-sm font-bold">{size}</span>
            </div>
          </div>

          <div className="px-5 py-5">
            <div className="h-1 w-full overflow-hidden rounded-full bg-forest/10">
              <div className="h-full rounded-full bg-gold transition-all duration-500" style={{ width: `${(selectedCount / size) * 100}%` }} />
            </div>

            {selectedCount === 0 ? (
              <p className="mt-5 text-[12px] leading-relaxed text-forest/45">
                Your box is empty. Pick any {size} packs from the ten flavours — duplicates welcome.
              </p>
            ) : (
              <ul className="mt-4 divide-y hairline">
                {Object.entries(selection).map(([slug, qty]) => {
                  const p = products.find((x) => x.slug === slug);
                  if (!p) return null;
                  return (
                    <li key={slug} className="flex items-center gap-3 py-2.5">
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: p.color.base }} />
                      <span className="flex-1 text-[12px] font-medium">{p.name}</span>
                      <span className="text-[11px] text-forest/45">× {qty}</span>
                      <button onClick={() => remove(slug)} className="text-forest/30 hover:text-forest" aria-label={`Remove ${p.name}`}>
                        <svg width="12" height="12" viewBox="0 0 20 20" aria-hidden="true">
                          <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="mt-5 border-t hairline pt-4">
              <div className="flex items-end justify-between">
                <span className="text-[11px] text-forest/50">Box price</span>
                <span className="font-display text-2xl font-bold">{format(option.price)}</span>
              </div>
              {retail > option.price && (
                <p className="mt-1 text-right text-[10px] text-olive">
                  {format(retail - option.price)} less than buying individually
                </p>
              )}
              <p className="mt-1 text-right text-[10px] text-forest/35">
                {format(option.price / size)} per 80g pack · shipping at checkout
              </p>
            </div>

            <button onClick={addBoxToCart} disabled={!full} className="btn btn-primary mt-5 w-full">
              {full ? "Add box to basket" : `${remaining} more to go`}
            </button>
            <p className="mt-3 text-center text-[10px] text-forest/35">
              Includes rigid gift packaging and a tasting card.
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border hairline p-4 text-[11px] leading-relaxed text-forest/50">
          <p className="font-semibold text-forest/70">Good to know</p>
          <p className="mt-1.5">
            Box prices are fixed regardless of flavour mix. Packs are 80g each. Build-a-box orders ship
            within 2 business days, subject to stock.
          </p>
        </div>
      </aside>
    </div>
  );
}
