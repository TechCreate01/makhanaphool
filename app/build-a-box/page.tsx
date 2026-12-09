import type { Metadata } from "next";
import { BoxBuilder } from "@/components/box-builder";

export const metadata: Metadata = {
  title: "Build Your Own Snack Box",
  description:
    "Choose your flavours, quantities and box size, then add a custom makhana box to your basket. 4-pack, 6-pack and 10-pack options.",
  alternates: { canonical: "/build-a-box" },
};

export default function BuildABoxPage() {
  return (
    <>
      <section className="border-b hairline bg-cream-deep/50">
        <div className="shell py-14 md:py-20">
          <p className="eyebrow text-forest/45">Build your own</p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.4rem,5.5vw,4.5rem)] leading-[0.95] font-bold tracking-tight">
            Your box. Your rules.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-forest/60">
            Pick a box size, fill it with any of the ten flavours, and see the price update as you go.
            Boxes ship in our rigid gift packaging with a tasting card.
          </p>
        </div>
      </section>

      <section className="shell py-10 md:py-16">
        <BoxBuilder />
      </section>
    </>
  );
}
