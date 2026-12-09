"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart, useCurrency, useToast } from "@/lib/store";
import { countries, FREE_SHIPPING_THRESHOLD, getShippingMethods } from "@/lib/shipping";
import Image from "next/image";
import { asset } from "@/lib/site";
import { getProduct } from "@/lib/products";
import { Pouch } from "./pouch";

export function CartPage() {
  const cart = useCart();
  const { format } = useCurrency();
  const { notify } = useToast();
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [country, setCountry] = useState("US");

  const methods = getShippingMethods(country);
  const standard = methods[0];
  const shipping = cart.subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : standard.price;
  const progress = Math.min(100, (cart.subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  if (cart.count === 0) {
    return (
      <div className="shell flex flex-col items-center py-24 text-center md:py-32">
        <p className="eyebrow text-forest/40">Basket</p>
        <h1 className="mt-4 max-w-lg font-display text-4xl leading-[1] font-bold tracking-tight">
          Nothing in here yet.
        </h1>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-forest/55">
          Start with the Starter Pack — four flavours, one very reasonable decision.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn btn-primary">Shop all flavours</Link>
          <Link href="/build-a-box" className="btn btn-outline">Build a box</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="shell py-12 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-forest/45">Basket</p>
          <h1 className="mt-3 font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[0.95] font-bold tracking-tight">
            Your basket
          </h1>
        </div>
        <Link href="/shop" className="text-[10px] font-bold tracking-[0.16em] text-forest/50 uppercase underline underline-offset-4 hover:text-forest">
          Continue shopping
        </Link>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-14">
        <div>
          <div className="flex items-center justify-between border-y hairline py-3 text-[10px] font-semibold tracking-[0.14em] text-forest/40 uppercase">
            <span>Item</span>
            <span>Total</span>
          </div>
          <ul className="divide-y hairline">
            {cart.lines.map((line) => (
              <li key={line.key} className="flex gap-4 py-6 md:gap-6">
                <div className="relative grid h-28 w-24 shrink-0 place-items-center overflow-hidden rounded-xl" style={{ background: line.color?.tint ?? "#ece3d4" }}>
                  {(() => {
                    const img = getProduct(line.slug)?.image;
                    return img ? (
                      <Image src={asset(img)} alt={line.name} fill sizes="96px" className="object-contain p-2" />
                    ) : (
                      <Pouch
                        name={line.name}
                        color={{
                          base: line.color?.base ?? "#d9cbb4",
                          deep: line.color?.deep ?? "#8a7a5c",
                          tint: "#fbf8f1",
                          ink: "#23251f",
                        }}
                        weight=""
                        className="h-24 w-auto translate-y-2"
                      />
                    );
                  })()}
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link href={line.kind === "single" || line.kind === "bundle" ? `/product/${line.slug}` : "/build-a-box"} className="font-display text-lg leading-tight font-semibold hover:text-forest/70">
                        {line.name}
                      </Link>
                      <p className="mt-1 text-[11px] tracking-wide text-forest/45">
                        {line.size}{line.meta ? ` · ${line.meta}` : ""}
                      </p>
                      {line.contents && (
                        <p className="mt-1.5 max-w-sm text-[11px] leading-relaxed text-forest/40">
                          {line.contents.join(" · ")}
                        </p>
                      )}
                    </div>
                    <p className="text-sm font-bold">{format(line.unitPrice * line.qty)}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="inline-flex items-center rounded-full border hairline">
                      <button onClick={() => cart.updateQty(line.key, line.qty - 1)} className="px-3 py-1.5 text-forest/55 hover:text-forest" aria-label="Decrease quantity">−</button>
                      <span className="min-w-7 text-center text-xs font-semibold">{line.qty}</span>
                      <button onClick={() => cart.updateQty(line.key, line.qty + 1)} className="px-3 py-1.5 text-forest/55 hover:text-forest" aria-label="Increase quantity">+</button>
                    </div>
                    <button onClick={() => cart.removeItem(line.key)} className="text-[10px] font-semibold tracking-[0.12em] text-forest/35 uppercase hover:text-forest">
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl border hairline bg-paper p-6">
            <h2 className="font-display text-xl font-bold tracking-tight">Summary</h2>

            <div className="mt-5">
              <div className="h-1 w-full overflow-hidden rounded-full bg-forest/10">
                <div className="h-full rounded-full bg-gold transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-2 text-[11px] text-forest/50">
                {cart.subtotal >= FREE_SHIPPING_THRESHOLD
                  ? "Free tracked shipping unlocked."
                  : `${format(FREE_SHIPPING_THRESHOLD - cart.subtotal)} from free tracked shipping.`}
              </p>
            </div>

            <form
              className="mt-5 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                const result = cart.applyDiscount(code);
                setMessage({ ok: result.ok, text: result.message });
                if (result.ok) notify(result.message);
                setCode("");
              }}
            >
              <label className="sr-only" htmlFor="cart-discount">Discount code</label>
              <input
                id="cart-discount"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Discount code"
                className="min-w-0 flex-1 rounded-full border hairline bg-cream/60 px-4 py-2.5 text-xs uppercase tracking-widest placeholder:normal-case placeholder:tracking-normal placeholder:text-forest/35 focus:border-forest/40 focus:outline-none"
              />
              <button className="rounded-full border border-forest/25 px-4 text-[10px] font-bold tracking-[0.12em] uppercase hover:bg-forest hover:text-cream">
                Apply
              </button>
            </form>
            {message && <p className={`mt-2 text-[11px] ${message.ok ? "text-olive" : "text-[#8a3a2a]"}`}>{message.text}</p>}
            {cart.discount && (
              <div className="mt-2 flex items-center justify-between rounded-lg bg-olive/10 px-3 py-2 text-[11px] text-olive">
                <span>{cart.discount.code} — {cart.discount.label}</span>
                <button onClick={cart.removeDiscount} className="font-semibold underline underline-offset-2">Remove</button>
              </div>
            )}

            <div className="mt-5">
              <label htmlFor="cart-country" className="mb-1.5 block text-[10px] font-semibold tracking-[0.14em] text-forest/45 uppercase">
                Shipping estimate
              </label>
              <select
                id="cart-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full rounded-xl border hairline bg-cream/50 px-4 py-2.5 text-sm outline-none focus:border-forest/40"
              >
                {countries.map((c) => (
                  <option key={c.code} value={c.code}>{c.name}</option>
                ))}
              </select>
            </div>

            <dl className="mt-5 space-y-2.5 border-t hairline pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-forest/55">Subtotal</dt>
                <dd className="font-semibold">{format(cart.subtotal)}</dd>
              </div>
              {cart.discountValue > 0 && (
                <div className="flex justify-between text-olive">
                  <dt>Discount ({cart.discount?.code})</dt>
                  <dd>−{format(cart.discountValue)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-forest/55">Shipping ({standard.label})</dt>
                <dd className="font-semibold">{shipping === 0 ? "Free" : format(shipping)}</dd>
              </div>
              <div className="flex justify-between border-t hairline pt-3">
                <dt className="font-display text-base font-bold">Estimated total</dt>
                <dd className="font-display text-lg font-bold">{format(cart.subtotal - cart.discountValue + shipping)}</dd>
              </div>
            </dl>
            <p className="mt-2 text-[10px] leading-relaxed text-forest/35">
              Duties and taxes, where applicable, are calculated at checkout. Displayed currency uses indicative exchange rates.
            </p>

            <Link href="/checkout" className="btn btn-primary mt-5 w-full">Checkout</Link>
            <p className="mt-3 text-center text-[10px] text-forest/35">Secure checkout · Guest checkout available</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
