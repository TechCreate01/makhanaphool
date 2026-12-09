"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Product } from "@/lib/products";
import { useCart, useCurrency, useToast } from "@/lib/store";
import { Pouch } from "./pouch";
import { Stars } from "./stars";
import { asset } from "@/lib/site";

type Gallery = { type: "front" | "back" | "photo"; src?: string; alt?: string };

const sizes = ["40g", "80g", "160g"] as const;

function Accordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b hairline">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-4 text-left text-[11px] font-bold tracking-[0.15em] text-forest uppercase"
      >
        {title}
        <span className={`text-forest/40 transition-transform duration-300 ${open ? "rotate-45" : ""}`}>+</span>
      </button>
      {open && <div className="pb-5 text-[13px] leading-relaxed text-forest/60">{children}</div>}
    </div>
  );
}

export function ProductDetail({ product, related }: { product: Product; related: Product[] }) {
  const { format } = useCurrency();
  const cart = useCart();
  const { notify } = useToast();
  const router = useRouter();
  const [size, setSize] = useState<(typeof sizes)[number]>("80g");
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const list = JSON.parse(window.localStorage.getItem("mp_wishlist_v1") ?? "[]") as string[];
      setSaved(list.includes(product.slug));
    } catch {
      /* ignore */
    }
  }, [product.slug]);

  function toggleWishlist() {
    try {
      const list = JSON.parse(window.localStorage.getItem("mp_wishlist_v1") ?? "[]") as string[];
      const next = saved ? list.filter((s) => s !== product.slug) : [...list, product.slug];
      window.localStorage.setItem("mp_wishlist_v1", JSON.stringify(next));
      setSaved(!saved);
      notify(saved ? "Removed from wishlist" : "Saved to wishlist");
    } catch {
      notify("Could not save to wishlist", "error");
    }
  }

  const isBundle = product.kind === "bundle";
  const unitPrice = isBundle ? product.bundlePrice ?? 0 : product.prices?.[size] ?? 0;

  const gallery: Gallery[] = isBundle
    ? [
        { type: "photo", src: asset("/images/gift-box.jpg"), alt: `${product.name} gift box` },
        { type: "photo", src: asset("/images/makhana-bowl.jpg"), alt: "Roasted makhana close-up" },
        { type: "photo", src: asset("/images/roasting.jpg"), alt: "Makhana roasting process" },
      ]
    : [
        { type: "photo", src: asset(product.image!), alt: product.name },
        { type: "photo", src: asset("/images/makhana-bowl.jpg"), alt: "Roasted makhana close-up" },
        { type: "photo", src: asset("/images/roasting.jpg"), alt: "Makhana roasting process" },
      ];

  function add(goToCheckout = false) {
    cart.addItem({
      slug: product.slug,
      name: product.name,
      size: isBundle ? `${product.bundleCount} packs` : size,
      unitPrice,
      qty,
      kind: isBundle ? "bundle" : "single",
      meta: isBundle ? "Gift boxed" : undefined,
      contents: isBundle ? product.notes : undefined,
      color: { base: product.color.base, deep: product.color.deep, tint: product.color.tint },
    });
    if (goToCheckout) router.push("/checkout");
    else notify(`${qty} × ${product.name} added to basket`);
  }

  return (
    <>
      <div className="shell py-6">
        <nav aria-label="Breadcrumb" className="text-[10px] tracking-[0.14em] text-forest/40 uppercase">
          <Link href="/" className="hover:text-forest">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/shop" className="hover:text-forest">Shop</Link>
          <span className="mx-2">/</span>
          <span className="text-forest/70">{product.name}</span>
        </nav>
      </div>

      <div className="shell grid gap-10 pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24">
        {/* Gallery */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div
            className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-t-[13rem] rounded-b-2xl"
            style={{ background: product.color.tint }}
          >
            {gallery[activeImage].type === "photo" || (gallery[activeImage].type === "front" && product.image) ? (
              <Image
                src={gallery[activeImage].type === "photo" ? gallery[activeImage].src! : asset(product.image!)}
                alt={gallery[activeImage].alt ?? product.name}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-contain p-6"
              />
            ) : (
              <Pouch
                name={product.name}
                color={product.color}
                weight={isBundle ? "" : size}
                intensity={product.intensity}
                variant={gallery[activeImage].type === "back" ? "back" : "front"}
                className="h-[86%] w-auto drop-shadow-[0_30px_35px_rgba(20,52,42,0.18)]"
              />
            )}
            {gallery[activeImage].type === "photo" && (
              <span className="absolute bottom-4 left-4 rounded-full bg-paper/85 px-3 py-1 text-[9px] font-semibold tracking-[0.12em] text-forest/60 uppercase backdrop-blur">
                Illustrative photography
              </span>
            )}
            {isBundle && (
              <span className="absolute top-5 left-5 rounded-full bg-forest px-3 py-1.5 text-[9px] font-bold tracking-[0.14em] text-cream uppercase">
                Save {product.compareAt ? Math.round((1 - unitPrice / product.compareAt) * 100) : 15}%
              </span>
            )}
          </div>

          <div className="mt-3 flex gap-2">
            {gallery.map((g, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                aria-label={`View image ${i + 1}`}
                aria-pressed={activeImage === i}
                className={`relative grid h-20 w-16 place-items-center overflow-hidden rounded-lg border transition ${
                  activeImage === i ? "border-forest" : "border-transparent hover:border-forest/25"
                }`}
                style={{ background: product.color.tint }}
              >
                {g.type === "photo" || (g.type === "front" && product.image) ? (
                  <Image src={g.type === "photo" ? g.src! : asset(product.image!)} alt="" fill sizes="64px" className="object-contain p-1" />
                ) : (
                  <Pouch
                    name={product.name}
                    color={product.color}
                    weight=""
                    variant={g.type}
                    className="h-16 w-auto translate-y-1"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Buy box */}
        <div>
          <p className="eyebrow text-forest/45">
            {isBundle ? "Variety box" : "Single pack"} · {isBundle ? `${product.bundleCount} packs` : "Roasted makhana"}
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[0.98] font-bold tracking-tight">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Stars rating={product.rating} size={13} />
            <a href="#reviews" className="text-[11px] text-forest/50 underline-offset-4 hover:underline">
              {product.rating.toFixed(1)} · {product.reviewCount} reviews
            </a>
            <span className="rounded-full bg-gold/20 px-2.5 py-1 text-[9px] font-bold tracking-[0.1em] text-forest/60 uppercase">
              {product.intensity === 0 ? "Gift ready" : `Intensity ${product.intensity}/5`}
            </span>
            <button
              onClick={toggleWishlist}
              aria-pressed={saved}
              aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
              className={`ml-auto grid h-9 w-9 place-items-center rounded-full border transition ${
                saved ? "border-forest bg-forest text-cream" : "hairline text-forest/40 hover:border-forest/40 hover:text-forest"
              }`}
            >
              <svg width="15" height="15" viewBox="0 0 20 20" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <path d="M10 17s-6.5-4-6.5-8.4A3.6 3.6 0 0110 6.2a3.6 3.6 0 016.5 2.4C16.5 13 10 17 10 17z" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <p className="mt-5 max-w-lg text-[14.5px] leading-relaxed text-forest/65">{product.description}</p>

          <div className="mt-7 flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold">{format(unitPrice)}</span>
            <span className="text-[11px] text-forest/40">{isBundle ? `${product.bundleCount} packs included` : `per ${size} pouch`}</span>
            {product.compareAt && (
              <span className="text-sm text-forest/35 line-through">{format(product.compareAt)}</span>
            )}
          </div>

          {!isBundle && (
            <fieldset className="mt-7">
              <legend className="eyebrow text-forest/45">Size</legend>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    aria-pressed={size === s}
                    className={`rounded-xl border px-4 py-3 text-left transition ${
                      size === s ? "border-forest bg-forest/[0.04]" : "hairline hover:border-forest/35"
                    }`}
                  >
                    <span className="block text-sm font-semibold">{s}</span>
                    <span className="mt-0.5 block text-[11px] text-forest/50">{format(product.prices?.[s] ?? 0)}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <div className="mt-6 flex flex-wrap items-stretch gap-3">
            <div className="inline-flex items-center rounded-full border hairline">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-3 text-forest/60 hover:text-forest" aria-label="Decrease quantity">−</button>
              <span className="min-w-8 text-center text-sm font-semibold" aria-live="polite">{qty}</span>
              <button onClick={() => setQty(Math.min(20, qty + 1))} className="px-4 py-3 text-forest/60 hover:text-forest" aria-label="Increase quantity">+</button>
            </div>
            <button onClick={() => add()} className="btn btn-primary flex-1">
              Add to basket · {format(unitPrice * qty)}
            </button>
          </div>
          <button onClick={() => add(true)} className="btn btn-outline mt-3 w-full">
            Buy now
          </button>

          <div className="mt-6 space-y-2.5 rounded-xl bg-paper p-4 text-[11.5px] leading-relaxed text-forest/60">
            <p className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              Free tracked shipping on orders over $65. Duties calculated at checkout where applicable.
            </p>
            <p className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              Ships in 1–2 business days from our roastery. International delivery 3–8 business days.
            </p>
            <p className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              30-day freshness guarantee. Not happy with the crunch? We replace or refund.
            </p>
          </div>

          <div className="mt-7 border-t hairline">
            <Accordion title="Highlights" defaultOpen>
              <ul className="space-y-1.5">
                <li>· {isBundle ? product.description : product.tagline}</li>
                <li>· Roasted, never fried — no palm oil</li>
                <li>· {product.notes.join(" · ")}</li>
                <li>· Resealable high-barrier pouch</li>
                <li>· Vegetarian recipe†</li>
              </ul>
            </Accordion>

            <Accordion title="Ingredients">
              <p>{product.ingredients}</p>
              <p className="mt-3 text-[11px] text-forest/40">
                Full ingredient declarations are finalised per destination market before trading.
                This text is a development placeholder.
              </p>
            </Accordion>

            <Accordion title="Allergens">
              <p>{product.allergens}</p>
              <p className="mt-2">Packed in a facility that also handles milk, mustard, sesame and tree nuts. Not suitable for nut allergy sufferers unless confirmed on pack.</p>
            </Accordion>

            <Accordion title="Nutrition (per 100g)">
              <table className="w-full text-[12px]">
                <tbody>
                  {product.nutrition.map((n) => (
                    <tr key={n.label} className="border-b hairline last:border-0">
                      <th scope="row" className="py-1.5 text-left font-medium text-forest/55">{n.label}</th>
                      <td className="py-1.5 text-right font-semibold text-forest/75">{n.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-[11px] text-forest/40">Illustrative values pending laboratory analysis. Replace with verified data before launch.</p>
            </Accordion>

            <Accordion title="Dietary information">
              <ul className="space-y-1.5">
                <li>· Plant-based† — no animal-derived ingredients in the classic range</li>
                <li>· Gluten-free† — naturally gluten-free recipe</li>
                <li>· Vegetarian† · Non-GMO†</li>
              </ul>
              <p className="mt-3 text-[11px] text-forest/40">
                † Pending third-party certification. Do not rely on these statements for allergen or
                dietary decisions until verified on pack.
              </p>
            </Accordion>

            <Accordion title="Storage, shelf life & origin">
              <ul className="space-y-1.5">
                <li>· Store in a cool, dry place, away from direct sunlight</li>
                <li>· Best within 4 weeks of opening; reseal after each serving</li>
                <li>· Best-before: 9 months from manufacture (indicative)</li>
                <li>· Country of origin: India · Roasted and packed in Bihar, India</li>
                <li>· Manufacturer and importer details are printed on each pack for its destination market</li>
              </ul>
            </Accordion>

            <Accordion title="Shipping & customs">
              <p>
                We ship to the US, UK, Canada, UAE, Australia and the EU. Shipping is calculated at
                checkout by destination and speed. For EU and UK orders, prices are shown DDP where
                supported; other destinations may incur import duties and taxes payable on delivery.
              </p>
              <p className="mt-2">
                Availability for each market is confirmed at checkout. Food import rules vary by
                country — see our <Link href="/legal/customs" className="underline underline-offset-2">customs policy</Link>.
              </p>
            </Accordion>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section id="reviews" className="border-t hairline bg-cream-deep/40 py-16 md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow text-forest/45">Reviews</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight">What people say</h2>
            <div className="mt-5 flex items-end gap-4">
              <span className="font-display text-5xl leading-none font-bold">{product.rating.toFixed(1)}</span>
              <div className="pb-1">
                <Stars rating={product.rating} size={14} />
                <p className="mt-1 text-[11px] text-forest/45">{product.reviewCount} reviews</p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-[10px] leading-relaxed text-forest/35">
              Review content is illustrative for build review. Import verified reviews from your review
              provider before launch.
            </p>
          </div>

          <ul className="divide-y hairline border-t hairline">
            {product.reviews.map((rev, i) => (
              <li key={`${rev.name}-${i}`} className="py-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Stars rating={rev.rating} size={11} />
                    <h3 className="mt-2 text-sm font-semibold">{rev.title}</h3>
                    <p className="mt-1 max-w-lg text-[13px] leading-relaxed text-forest/60">{rev.body}</p>
                    <p className="mt-2 text-[10px] tracking-[0.1em] text-forest/40 uppercase">
                      {rev.name} · {rev.country} · Sample review
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related */}
      <section className="shell py-16 md:py-24">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-forest/45">You may also like</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight md:text-3xl">Pairs well with</h2>
          </div>
          <Link href="/shop" className="text-[10px] font-bold tracking-[0.16em] text-forest uppercase underline underline-offset-4">
            Shop all
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCardMini key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Sticky mobile add to cart */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t hairline bg-paper/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-semibold">{product.name}</p>
            <p className="text-[10px] text-forest/45">{isBundle ? `${product.bundleCount} packs` : size}</p>
          </div>
          <button onClick={() => add()} className="btn btn-primary shrink-0 px-6 py-3 text-[10px]">
            Add · {format(unitPrice * qty)}
          </button>
        </div>
      </div>
    </>
  );
}

function ProductCardMini({ product }: { product: Product }) {
  const { format } = useCurrency();
  return (
    <Link href={`/product/${product.slug}`} className="group">
      <div
        className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-t-[7rem] rounded-b-lg"
        style={{ background: product.color.tint }}
      >
        {product.image ? (
          <Image src={asset(product.image)} alt={product.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-contain p-4 transition-transform duration-500 group-hover:-translate-y-1.5" />
        ) : (
          <Pouch
            name={product.name}
            color={product.color}
            weight=""
            className="h-[80%] w-auto transition-transform duration-500 group-hover:-translate-y-1.5"
          />
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-[13px] font-semibold leading-tight">{product.name}</h3>
          <p className="mt-0.5 text-[10.5px] text-forest/45">{product.tagline}</p>
        </div>
        <span className="text-[12px] font-semibold">
          {format(product.kind === "bundle" ? product.bundlePrice ?? 0 : product.prices?.["80g"] ?? 0)}
        </span>
      </div>
    </Link>
  );
}
