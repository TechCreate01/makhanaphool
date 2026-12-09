"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "@/lib/products";
import { useCart, useCurrency, useToast } from "@/lib/store";
import Image from "next/image";
import { asset } from "@/lib/site";
import { Pouch } from "./pouch";
import { Stars } from "./stars";

function lineFor(p: Product, size?: "40g" | "80g" | "160g") {
  if (p.kind === "bundle") {
    return {
      slug: p.slug,
      name: p.name,
      size: `${p.bundleCount ?? 4} packs`,
      unitPrice: p.bundlePrice ?? 0,
      kind: "bundle" as const,
      meta: "Gift boxed",
      contents: p.notes,
      color: { base: p.color.base, deep: p.color.deep, tint: p.color.tint },
    };
  }
  const chosen = size ?? "80g";
  return {
    slug: p.slug,
    name: p.name,
    size: chosen,
    unitPrice: p.prices?.[chosen] ?? 0,
    kind: "single" as const,
    meta: undefined,
    contents: undefined,
    color: { base: p.color.base, deep: p.color.deep, tint: p.color.tint },
  };
}

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { format } = useCurrency();
  const cart = useCart();
  const { notify } = useToast();
  const [quickView, setQuickView] = useState(false);

  const price = product.kind === "bundle" ? product.bundlePrice ?? 0 : product.prices?.["80g"] ?? 0;
  const compare = product.kind === "bundle" ? product.compareAt ?? null : null;
  const saving = product.compareAt && product.bundlePrice ? Math.round((1 - product.bundlePrice / product.compareAt) * 100) : 0;

  return (
    <>
      <article className="group relative flex flex-col">
        <div
          className="relative aspect-[4/5] overflow-hidden rounded-t-[10rem] rounded-b-xl"
          style={{ background: product.color.tint }}
        >
          {(product.bestseller || product.isNew) && (
            <span className="absolute top-5 left-1/2 z-10 -translate-x-1/2 rounded-full bg-paper/90 px-3 py-1 text-[9px] font-bold tracking-[0.16em] uppercase text-forest shadow-sm">
              {product.isNew ? "New arrival" : "Bestseller"}
            </span>
          )}
          <Link href={`/product/${product.slug}`} className="absolute inset-0" aria-label={product.name}>
            {product.image ? (
              <Image
                src={asset(product.image)}
                alt={product.name}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-contain p-6 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:scale-[1.04]"
              />
            ) : (
              <span className="grid h-full place-items-center p-8">
                <Pouch
                  name={product.name}
                  color={product.color}
                  weight={product.kind === "bundle" ? "" : "80g"}
                  intensity={product.intensity}
                  className="h-[82%] w-auto drop-shadow-[0_18px_24px_rgba(20,52,42,0.16)]"
                />
              </span>
            )}
          </Link>

          {saving > 0 && (
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-forest/90 px-3 py-1.5 text-[9px] font-bold tracking-[0.14em] text-cream uppercase">
              Save {saving}%
            </span>
          )}

          <div className="absolute inset-x-3 bottom-3 flex translate-y-3 gap-2 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100 focus-within:translate-y-0 focus-within:opacity-100">
            <button
              onClick={() => {
                cart.addItem(lineFor(product));
                notify(`${product.name} added to basket`);
              }}
              className="flex-1 rounded-full bg-forest px-4 py-2.5 text-[10px] font-bold tracking-[0.14em] text-cream uppercase transition hover:bg-forest-deep"
            >
              Quick add
            </button>
            <button
              onClick={() => setQuickView(true)}
              className="rounded-full border border-forest/20 bg-paper/95 px-4 py-2.5 text-[10px] font-bold tracking-[0.14em] text-forest uppercase transition hover:bg-paper"
              aria-label={`Quick view ${product.name}`}
            >
              View
            </button>
          </div>
        </div>

        <div className="flex flex-1 flex-col px-1 pt-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <Link href={`/product/${product.slug}`}>
                <h3 className="font-display text-[17px] leading-tight font-semibold tracking-tight">{product.name}</h3>
              </Link>
              <p className="mt-1 truncate text-[11.5px] text-forest/55">{product.tagline}</p>
            </div>
            <div className="text-right">
              <p className="text-[15px] font-bold">{format(price)}</p>
              {compare && <p className="text-[10px] text-forest/40 line-through">{format(compare)}</p>}
            </div>
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <Stars rating={product.rating} />
            <span className="text-[10px] text-forest/45">({product.reviewCount})</span>
            <span className="ml-auto text-[10px] text-forest/40">
              {product.kind === "bundle" ? `${product.bundleCount} packs` : "40g · 80g · 160g"}
            </span>
          </div>
        </div>
      </article>

      {quickView && <QuickView product={product} onClose={() => setQuickView(false)} />}
    </>
  );
}

function QuickView({ product, onClose }: { product: Product; onClose: () => void }) {
  const { format } = useCurrency();
  const cart = useCart();
  const { notify } = useToast();
  const [size, setSize] = useState<"40g" | "80g" | "160g">("80g");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const line = lineFor(product, size);
  const price = product.kind === "bundle" ? product.bundlePrice ?? 0 : product.prices?.[size] ?? 0;

  return (
    <div className="fixed inset-0 z-[85] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={`${product.name} quick view`}>
      <button className="absolute inset-0 bg-forest-deep/45 backdrop-blur-sm" onClick={onClose} aria-label="Close quick view" tabIndex={-1} />
      <div className="animate-rise relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-paper shadow-2xl sm:grid-cols-2">
        <div className="relative grid min-h-[16rem] place-items-center p-8" style={{ background: product.color.tint }}>
                      {product.image ? (
              <Image src={asset(product.image)} alt={product.name} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-contain p-6" />
            ) : (
              <Pouch
                name={product.name}
                color={product.color}
                weight={product.kind === "bundle" ? "" : size}
                intensity={product.intensity}
                className="h-64 w-auto"
              />
            )}
        </div>
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between">
            <p className="eyebrow text-forest/45">{product.kind === "bundle" ? "Variety box" : "Single pack"}</p>
            <button onClick={onClose} aria-label="Close" className="text-forest/40 hover:text-forest">
              <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight">{product.name}</h2>
          <div className="mt-2 flex items-center gap-2">
            <Stars rating={product.rating} />
            <span className="text-[11px] text-forest/45">{product.rating} · {product.reviewCount} reviews</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-forest/65">{product.description}</p>

          <div className="mt-5 flex items-center justify-between">
            <span className="font-display text-xl font-bold">{format(price)}</span>
            {product.kind === "single" && (
              <div className="inline-flex rounded-full border hairline p-0.5">
                {(["40g", "80g", "160g"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`rounded-full px-3 py-1.5 text-[10px] font-bold tracking-[0.1em] uppercase transition ${
                      size === s ? "bg-forest text-cream" : "text-forest/60"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => {
              cart.addItem(line);
              notify(`${product.name} added to basket`);
              onClose();
            }}
            className="btn btn-primary mt-5 w-full"
          >
            Add to basket
          </button>
          <Link href={`/product/${product.slug}`} onClick={onClose} className="mt-3 block text-center text-[10px] font-semibold tracking-[0.16em] text-forest/50 uppercase hover:text-forest">
            Full product details
          </Link>
        </div>
      </div>
    </div>
  );
}
