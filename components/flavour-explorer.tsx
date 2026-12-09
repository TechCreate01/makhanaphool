"use client";

import Link from "next/link";
import { useState } from "react";
import { products } from "@/lib/products";
import Image from "next/image";
import { asset } from "@/lib/site";
import { Pouch } from "./pouch";
import { useCurrency } from "@/lib/store";

export function FlavourExplorer() {
  const [active, setActive] = useState(1);
  const { format } = useCurrency();
  const flavour = products[active];

  return (
    <div>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
        {products.map((p, i) => (
          <button
            key={p.slug}
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[11px] font-semibold whitespace-nowrap transition-all ${
              i === active
                ? "border-transparent text-cream shadow-sm"
                : "border-forest/12 text-forest/65 hover:border-forest/30"
            }`}
            style={i === active ? { background: p.color.deep } : undefined}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: i === active ? "#f6f1e7" : p.color.base }} />
            {p.flavour}
          </button>
        ))}
      </div>

      <div
        key={flavour.slug}
        className="animate-rise mt-6 grid overflow-hidden rounded-2xl md:grid-cols-[0.9fr_1.1fr]"
        style={{ background: flavour.color.tint }}
      >
        <div className="relative grid min-h-[20rem] place-items-center p-8 md:min-h-[26rem]">
          <div
            className="absolute inset-8 rounded-t-[8rem] rounded-b-2xl opacity-40"
            style={{ background: `radial-gradient(ellipse at 50% 80%, ${flavour.color.base}, transparent 70%)` }}
          />
          {flavour.image ? (
            <Image
              src={asset(flavour.image)}
              alt={flavour.name}
              width={400}
              height={540}
              className="relative h-[15rem] w-auto object-contain drop-shadow-[0_24px_30px_rgba(20,52,42,0.2)] md:h-[19rem]"
            />
          ) : (
            <Pouch
              name={flavour.name}
              color={flavour.color}
              intensity={flavour.intensity}
              className="relative h-[15rem] w-auto drop-shadow-[0_24px_30px_rgba(20,52,42,0.2)] md:h-[19rem]"
            />
          )}
        </div>

        <div className="flex flex-col justify-center p-7 md:p-12" style={{ color: flavour.color.ink }}>
          <p className="eyebrow opacity-60">Flavour no. {String(active + 1).padStart(2, "0")}</p>
          <h3 className="mt-3 font-display text-3xl leading-[1.05] font-bold tracking-tight md:text-4xl">
            {flavour.name}
          </h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed opacity-75">{flavour.description}</p>

          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[11px]">
            <div>
              <dt className="eyebrow opacity-50">Notes</dt>
              <dd className="mt-1 font-medium opacity-80">{flavour.notes.join(" · ")}</dd>
            </div>
            <div>
              <dt className="eyebrow opacity-50">Intensity</dt>
              <dd className="mt-1.5 flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <span
                    key={n}
                    className="h-2.5 w-2.5 rounded-full border"
                    style={{
                      borderColor: flavour.color.ink,
                      background: n <= flavour.intensity ? flavour.color.ink : "transparent",
                      opacity: n <= flavour.intensity ? 0.85 : 0.25,
                    }}
                  />
                ))}
              </dd>
            </div>
            <div>
              <dt className="eyebrow opacity-50">From</dt>
              <dd className="mt-1 font-bold">{format(flavour.prices?.["80g"] ?? 0)}</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href={`/product/${flavour.slug}`} className="btn" style={{ background: flavour.color.ink, color: flavour.color.tint }}>
              Shop this flavour
            </Link>
            <Link href="/flavours" className="text-[10px] font-bold tracking-[0.16em] uppercase underline underline-offset-4 opacity-60 hover:opacity-100">
              See all ten
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
