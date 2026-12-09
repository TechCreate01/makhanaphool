import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { allProducts } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { EnquiryForm } from "@/components/enquiry-form";
import { Reveal } from "@/components/reveal";
import { asset } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gift Boxes & Corporate Orders",
  description:
    "Premium makhana gift boxes and corporate hampers for birthdays, festive gifting, client thank-yous and event giveaways. Custom branding available for volume orders.",
  alternates: { canonical: "/gifts" },
};

const occasions = [
  { title: "Birthdays", copy: "A box that is not another candle. Add a handwritten note at checkout." },
  { title: "Corporate gifting", copy: "Client and team gifts with your logo on the sleeve, dispatched on your schedule." },
  { title: "Festive boxes", copy: "Seasonal collections in limited-edition colours, released each autumn." },
  { title: "Premium hampers", copy: "The Ultimate Collection: all sixteen packs, magnetic gift box, tasting menu." },
  { title: "Event giveaways", copy: "Compact single packs with a branded belly band for conferences and launches." },
  { title: "Custom branded boxes", copy: "Bespoke flavour mix, packaging print and insert cards from 100 units." },
];

export default function GiftsPage() {
  const giftProducts = allProducts.filter((p) => p.kind === "bundle");

  return (
    <>
      <section className="border-b hairline bg-cream">
        <div className="shell grid items-center gap-10 py-12 md:grid-cols-2 md:gap-16 md:py-16">
          <div>
            <p className="eyebrow text-forest/45">Gifting</p>
            <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.92] font-bold tracking-tight">
              Good gifting
              <br /> is specific.
            </h1>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-forest/65">
              A snack box says something better than a voucher: we thought about this, and we hope you
              enjoy it. Rigid packaging, no plastic filler, and a flavour range wide enough for
              everyone at the table.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#collection" className="btn btn-primary">Shop gift boxes</Link>
              <Link href="#corporate" className="btn btn-outline">Corporate orders</Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-t-[9rem] rounded-b-2xl">
            <Image
              src={asset("/images/gift-box.jpg")}
              alt="MakhanaPhool premium gift box with four pouches"
              fill
              priority
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section id="collection" className="shell py-16 md:py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-forest/45">The gift collection</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1] font-bold tracking-tight">
              Boxed, ribboned, ready.
            </h2>
          </div>
          <p className="max-w-xs text-[10px] leading-relaxed text-forest/35">
            Gift notes can be added at checkout. Gift boxes dispatch in protective outer cartons.
          </p>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
          {giftProducts.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </section>

      <section className="bg-cream-deep/50 py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-forest/45">Occasions</p>
            <h2 className="mt-3 max-w-2xl font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1] font-bold tracking-tight">
              A box for the reason.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border hairline bg-forest/10 sm:grid-cols-2 lg:grid-cols-3">
            {occasions.map((o, i) => (
              <Reveal key={o.title} delay={i * 50} className="bg-paper">
                <div className="h-full p-6">
                  <h3 className="font-display text-lg font-semibold">{o.title}</h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-forest/55">{o.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="corporate" className="shell py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-forest/45">Corporate &amp; bulk</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1] font-bold tracking-tight">
              Your logo.
              <br /> Our crunch.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-forest/65">
              We work with companies on client gifts, employee welcome boxes, conference giveaways and
              festive hampers. Custom sleeves, insert cards and mixed-flavour boxes are available from
              100 units.
            </p>
            <ul className="mt-7 space-y-3 border-t hairline pt-5 text-[12.5px] text-forest/60">
              {[
                "Custom sleeve artwork or belly bands",
                "Your choice of flavour mix and pack sizes",
                "Consolidated delivery to one or many addresses",
                "Destination-specific labelling and import documentation",
                "Net-30 invoicing for approved accounts",
              ].map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-7 rounded-xl border hairline bg-paper p-4 text-[11px] leading-relaxed text-forest/45">
              <strong className="text-forest/70">Indicative only.</strong> Minimum quantities, lead
              times and pricing are confirmed per project and destination. Nothing on this page is a
              binding quote.
            </div>
            <p className="mt-6 text-[11px] text-forest/45">
              Prefer email? <span className="font-semibold text-forest/70">hello@makhanaphool.com</span>
            </p>
          </Reveal>

          <Reveal delay={100} className="rounded-2xl border hairline bg-cream-deep/40 p-6 md:p-8">
            <h3 className="font-display text-xl font-bold tracking-tight">Corporate enquiry</h3>
            <p className="mt-1.5 text-[12px] text-forest/50">
              Tell us the shape of the project. We reply within two business days.
            </p>
            <div className="mt-6">
              <EnquiryForm mode="corporate" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
