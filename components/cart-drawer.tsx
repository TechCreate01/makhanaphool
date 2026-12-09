"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart, useCurrency, useToast } from "@/lib/store";
import Image from "next/image";
import { asset } from "@/lib/site";
import { getProduct } from "@/lib/products";
import { Pouch } from "./pouch";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/shipping";

export function CartDrawer() {
  const cart = useCart();
  const { format } = useCurrency();
  const { notify } = useToast();
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    if (!cart.isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && cart.closeCart();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [cart]);

  if (!cart.isOpen) return null;

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cart.subtotal);
  const progress = Math.min(100, (cart.subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="fixed inset-0 z-[90]" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <button
        className="absolute inset-0 cursor-default bg-forest-deep/40 backdrop-blur-[2px]"
        onClick={cart.closeCart}
        aria-label="Close cart"
        tabIndex={-1}
      />
      <aside className="drawer-enter absolute inset-y-0 right-0 flex w-full max-w-[27rem] flex-col bg-paper shadow-2xl">
        <header className="flex items-center justify-between border-b hairline px-6 py-5">
          <div>
            <p className="eyebrow text-forest/50">Basket</p>
            <h2 className="mt-1 font-display text-xl font-bold">
              {cart.count === 0 ? "Empty" : `${cart.count} item${cart.count > 1 ? "s" : ""}`}
            </h2>
          </div>
          <button onClick={cart.closeCart} className="rounded-full p-2 text-forest/60 transition hover:bg-forest/5 hover:text-forest" aria-label="Close cart">
            <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        {cart.count > 0 && (
          <div className="border-b hairline px-6 py-3">
            <div className="h-1 w-full overflow-hidden rounded-full bg-forest/10">
              <div className="h-full rounded-full bg-gold transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-2 text-[11px] tracking-wide text-forest/60">
              {remaining > 0
                ? `${format(remaining)} away from free tracked shipping`
                : "You've unlocked free tracked shipping"}
            </p>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6">
          {cart.count === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-5 py-16 text-center">
              <p className="max-w-[15rem] text-sm text-forest/60">Your basket is waiting. Start with the four-pack everyone orders.</p>
              <Link href="/shop" onClick={cart.closeCart} className="btn btn-primary">
                Shop all flavours
              </Link>
            </div>
          ) : (
            <ul className="divide-y hairline">
              {cart.lines.map((line) => (
                <li key={line.key} className="flex gap-4 py-5">
                  <div
                    className="relative grid h-24 w-20 shrink-0 place-items-center overflow-hidden rounded-xl"
                    style={{ background: line.color?.tint ?? "#ece3d4" }}
                  >
                    {(() => {
                      const img = getProduct(line.slug)?.image;
                      return img ? (
                        <Image src={asset(img)} alt={line.name} fill sizes="80px" className="object-contain p-1" />
                      ) : (
                        <Pouch
                          name={line.name}
                          color={{
                            base: line.color?.base ?? "#d9cbb4",
                            deep: line.color?.deep ?? "#8a7a5c",
                            tint: "#fbf8f1",
                            ink: "#23251f",
                          }}
                          weight={line.size}
                          className="h-[88px] w-auto translate-y-2"
                        />
                      );
                    })()}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link href={line.kind === "single" ? `/product/${line.slug}` : line.kind === "bundle" ? `/product/${line.slug}` : "/build-a-box"} className="text-sm font-semibold leading-tight hover:text-forest/70" onClick={cart.closeCart}>
                          {line.name}
                        </Link>
                        <p className="mt-0.5 text-[11px] tracking-wide text-forest/50">{line.size}{line.meta ? ` · ${line.meta}` : ""}</p>
                        {line.contents && (
                          <p className="mt-1 line-clamp-2 text-[11px] text-forest/45">{line.contents.join(" · ")}</p>
                        )}
                      </div>
                      <p className="text-sm font-semibold">{format(line.unitPrice * line.qty)}</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="inline-flex items-center rounded-full border hairline">
                        <button className="px-2.5 py-1 text-forest/60 hover:text-forest" onClick={() => cart.updateQty(line.key, line.qty - 1)} aria-label={`Decrease ${line.name} quantity`}>
                          −
                        </button>
                        <span className="min-w-6 text-center text-xs font-semibold">{line.qty}</span>
                        <button className="px-2.5 py-1 text-forest/60 hover:text-forest" onClick={() => cart.updateQty(line.key, line.qty + 1)} aria-label={`Increase ${line.name} quantity`}>
                          +
                        </button>
                      </div>
                      <button className="text-[10px] uppercase tracking-[0.14em] text-forest/40 underline-offset-4 hover:text-forest hover:underline" onClick={() => cart.removeItem(line.key)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.count > 0 && (
          <footer className="border-t hairline bg-paper px-6 pt-4 pb-6">
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                const result = cart.applyDiscount(code);
                setMessage({ ok: result.ok, text: result.message });
                if (result.ok) notify(result.message);
                setCode("");
              }}
            >
              <label htmlFor="drawer-discount" className="sr-only">Discount code</label>
              <input
                id="drawer-discount"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Discount code"
                className="min-w-0 flex-1 rounded-full border hairline bg-cream/60 px-4 py-2 text-xs uppercase tracking-widest placeholder:normal-case placeholder:tracking-normal placeholder:text-forest/35 focus:border-forest/40 focus:outline-none"
              />
              <button type="submit" className="rounded-full border border-forest/25 px-4 text-[10px] font-bold uppercase tracking-[0.14em] hover:bg-forest hover:text-cream">
                Apply
              </button>
            </form>
            {message && <p className={`mt-2 text-[11px] ${message.ok ? "text-olive" : "text-[#8a3a2a]"}`}>{message.text}</p>}

            <div className="mt-4 flex items-center justify-between border-t hairline pt-4 text-sm">
              <span className="text-forest/60">Subtotal</span>
              <span className="font-display text-lg font-bold">{format(cart.subtotal)}</span>
            </div>
            {cart.discountValue > 0 && (
              <p className="mt-1 flex justify-between text-xs text-olive">
                <span>{cart.discount?.code}</span>
                <span>−{format(cart.discountValue)}</span>
              </p>
            )}
            <p className="mt-1 text-[10px] tracking-wide text-forest/40">Shipping, taxes and duties calculated at checkout.</p>

            <Link href="/checkout" onClick={cart.closeCart} className="btn btn-primary mt-4 w-full">
              Checkout
            </Link>
            <Link href="/cart" onClick={cart.closeCart} className="mt-3 block text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-forest/50 hover:text-forest">
              View full basket
            </Link>
          </footer>
        )}
      </aside>
    </div>
  );
}
