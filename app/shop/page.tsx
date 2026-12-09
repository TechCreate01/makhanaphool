import type { Metadata } from "next";
import { ShopGrid } from "@/components/shop-grid";

export const metadata: Metadata = {
  title: "Shop All Makhana",
  description:
    "Shop premium roasted makhana in ten flavours — classic, spicy, cheese and sweet — plus variety packs and gift boxes. Ships to the US, UK, Canada, UAE, Australia and the EU.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <section className="border-b hairline bg-cream-deep/50">
        <div className="shell py-14 md:py-20">
          <p className="eyebrow text-forest/45">The range</p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.4rem,5.5vw,4.5rem)] leading-[0.95] font-bold tracking-tight">
            Shop all flavours.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-forest/60">
            Ten single-origin flavours, four curated bundles and a build-your-own box. Everything is
            roasted in small batches, never fried, and packed in resealable high-barrier pouches.
          </p>
        </div>
      </section>

      <section className="shell py-10 md:py-14">
        <ShopGrid />
      </section>
    </>
  );
}
