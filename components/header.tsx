"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { allProducts } from "@/lib/products";
import { useCart, useCurrency } from "@/lib/store";
import { Logo } from "./logo";
import { CurrencySelect } from "./currency-select";
import Image from "next/image";
import { asset } from "@/lib/site";
import { getProduct } from "@/lib/products";
import { Pouch } from "./pouch";
import { CartDrawer } from "./cart-drawer";

const nav = [
  { href: "/shop", label: "Shop All" },
  { href: "/flavours", label: "Our Flavours" },
  { href: "/build-a-box", label: "Build a Box" },
  { href: "/why-makhana", label: "Why Makhana?" },
  { href: "/our-story", label: "Our Story" },
  { href: "/gifts", label: "Gift Boxes" },
  { href: "/contact", label: "Contact" },
];

const announcements = [
  "Free tracked shipping over $65",
  "Launch offer — 10% off with WELCOME10",
  "Now shipping to the US, UK, Canada, UAE, Australia & the EU",
  "Roasted in small batches · Never fried",
];

export function Header() {
  const cart = useCart();
  const { format } = useCurrency();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allProducts
      .filter((p) =>
        `${p.name} ${p.flavour} ${p.tagline} ${p.notes.join(" ")} ${p.category}`.toLowerCase().includes(q),
      )
      .slice(0, 5);
  }, [query]);

  return (
    <>
      <div className="relative z-50 overflow-hidden bg-forest-deep text-cream">
        <div className="flex w-max animate-marquee gap-10 py-2.5 text-[10px] font-semibold tracking-[0.18em] uppercase whitespace-nowrap hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center gap-10" aria-hidden={copy === 1}>
              {announcements.map((a) => (
                <span key={a} className="flex items-center gap-10">
                  {a}
                  <span className="text-gold">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b hairline bg-cream/90 backdrop-blur-md">
        <div className="shell flex h-[4.5rem] items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              className="-ml-1 rounded-full p-2 text-forest xl:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <svg width="20" height="20" viewBox="0 0 22 22" aria-hidden="true">
                <path d="M2 6h18M2 11h18M2 16h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
            <Link href="/" aria-label="MAKHO home">
              <Logo />
            </Link>
          </div>

          <nav className="hidden items-center gap-6 xl:flex" aria-label="Main">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative text-[10.5px] font-semibold tracking-[0.13em] whitespace-nowrap text-forest/75 uppercase transition-colors hover:text-forest"
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-forest transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <div className="hidden lg:block">
              <CurrencySelect compact />
            </div>
            <button
              onClick={() => setSearchOpen(true)}
              className="rounded-full p-2.5 text-forest/75 transition hover:bg-forest/5 hover:text-forest"
              aria-label="Search products"
            >
              <svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.8" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M13 13l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
            <Link
              href="/account"
              className="hidden rounded-full p-2.5 text-forest/75 transition hover:bg-forest/5 hover:text-forest sm:block"
              aria-label="Your account"
            >
              <svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="10" cy="6.5" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M3.4 18c.6-3.4 3.3-5.4 6.6-5.4s6 2 6.6 5.4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </Link>
            <button
              onClick={cart.openCart}
              className="relative rounded-full p-2.5 text-forest transition hover:bg-forest/5"
              aria-label={`Open cart, ${cart.count} items`}
            >
              <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 6h12l-1 11H5L4 6z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M7.5 6V4.8a2.5 2.5 0 015 0V6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              {cart.count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-forest px-1 text-[9px] font-bold text-cream">
                  {cart.count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <CartDrawer />

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[95] bg-forest-deep/45 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Search">
          <div className="animate-rise mx-auto mt-[8vh] w-[92%] max-w-2xl overflow-hidden rounded-2xl bg-paper shadow-2xl">
            <div className="flex items-center gap-3 border-b hairline px-5 py-4">
              <svg width="18" height="18" viewBox="0 0 20 20" className="text-forest/40" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.8" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M13 13l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search flavours, gifts, bundles…"
                className="flex-1 bg-transparent text-base outline-none placeholder:text-forest/35"
                aria-label="Search"
              />
              <button onClick={() => setSearchOpen(false)} className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest/45 hover:text-forest">
                Close
              </button>
            </div>
            <div className="max-h-[55vh] overflow-y-auto">
              {query.trim() === "" ? (
                <div className="px-5 py-6">
                  <p className="eyebrow text-forest/40">Popular right now</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {["Cream & Onion", "Peri Peri", "Gift boxes", "Variety packs", "Dark chocolate"].map((term) => (
                      <button key={term} onClick={() => setQuery(term)} className="rounded-full border hairline px-3 py-1.5 text-xs text-forest/70 hover:border-forest/40 hover:text-forest">
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 ? (
                <p className="px-5 py-10 text-center text-sm text-forest/50">
                  No results for “{query}”. Try “peri”, “gift” or “bundle”.
                </p>
              ) : (
                <ul className="divide-y hairline">
                  {results.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/product/${p.slug}`} onClick={() => setSearchOpen(false)} className="flex items-center gap-4 px-5 py-3 transition hover:bg-cream">
                        <div className="relative grid h-14 w-11 shrink-0 place-items-center overflow-hidden rounded-md" style={{ background: p.color.tint }}>
                          {(() => {
                            const img = getProduct(p.slug)?.image;
                            return img ? (
                              <Image src={asset(img)} alt={p.name} fill sizes="44px" className="object-contain p-0.5" />
                            ) : (
                              <Pouch name={p.name} color={p.color} weight={p.kind === "bundle" ? "" : "80g"} className="h-12 w-auto translate-y-1" />
                            );
                          })()}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold">{p.name}</p>
                          <p className="truncate text-[11px] text-forest/50">{p.tagline}</p>
                        </div>
                        <span className="text-sm font-semibold">
                          {format(p.kind === "bundle" ? (p.bundlePrice ?? 0) : (p.prices?.["80g"] ?? 0))}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[95] xl:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button className="absolute inset-0 bg-forest-deep/40 backdrop-blur-sm" onClick={() => setMenuOpen(false)} aria-label="Close menu" tabIndex={-1} />
          <div className="animate-rise absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-cream p-6">
            <div className="flex items-center justify-between">
              <Logo compact />
              <button onClick={() => setMenuOpen(false)} aria-label="Close menu" className="p-2 text-forest/60">
                <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <nav className="mt-10 flex flex-col gap-1" aria-label="Mobile">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b hairline py-4 font-display text-2xl font-semibold tracking-tight"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto space-y-4 pt-8">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-forest/45">Currency</span>
                <CurrencySelect />
              </div>
              <Link href="/account" onClick={() => setMenuOpen(false)} className="btn btn-outline w-full">
                Account
              </Link>
              <p className="text-[10px] leading-relaxed text-forest/40">
                Ships from India · Import eligibility varies by destination
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

