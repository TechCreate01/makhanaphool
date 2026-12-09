import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/lib/products";
import { Pouch } from "@/components/pouch";
import { Reveal } from "@/components/reveal";
import { FlavourExplorer } from "@/components/flavour-explorer";

export const metadata: Metadata = {
  title: "Our Flavours",
  description:
    "Ten globally inspired makhana flavours — Himalayan pink salt, peri peri, cream & onion, chilli lime, smoky BBQ, cheddar, tandoori, sour cream & herbs, dark chocolate and caramel crunch.",
  alternates: { canonical: "/flavours" },
};

export default function FlavoursPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b hairline bg-cream">
        <div className="shell grid gap-10 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-end md:py-24">
          <div>
            <p className="eyebrow text-forest/45">The flavour library</p>
            <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.9] font-bold tracking-tight">
              Ten ways
              <br />
              to crunch.
            </h1>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-forest/65">
              Big, deliberate flavour built for a delicate base. Each blend was tested against the same
              question: does it make you reach back into the bag? These are proposed flavour concepts
              pending final SKU confirmation.
            </p>
          </div>
          <div className="hidden justify-end gap-2 md:flex">
            {products.slice(0, 5).map((p, i) => (
              <div
                key={p.slug}
                className="grid h-52 w-20 place-items-center overflow-hidden rounded-t-[4rem] rounded-b-md"
                style={{ background: p.color.tint, transform: `translateY(${i % 2 === 0 ? 0 : 18}px)` }}
              >
                <Pouch name={p.name} color={p.color} weight="" className="h-44 w-auto translate-y-3" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-16 md:py-24">
        <Reveal>
          <FlavourExplorer />
        </Reveal>
      </section>

      <section className="bg-cream-deep/50 py-16 md:py-24">
        <div className="shell">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-forest/45">Full library</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1] font-bold tracking-tight">
                Every flavour, in detail.
              </h2>
            </div>
            <p className="max-w-xs text-[10px] leading-relaxed text-forest/35">
              Intensity is a 1–5 scale based on our own tasting panel. Ingredient lines are development
              copy pending regulatory review.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {products.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 80}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl" style={{ background: p.color.tint }}>
                  <div className="grid sm:grid-cols-[0.85fr_1.15fr]">
                    <div className="relative grid min-h-[15rem] place-items-center p-6">
                      <div
                        className="absolute inset-x-6 bottom-6 h-24 rounded-full opacity-30 blur-2xl"
                        style={{ background: p.color.deep }}
                      />
                      <Pouch
                        name={p.name}
                        color={p.color}
                        intensity={p.intensity}
                        className="relative h-52 w-auto drop-shadow-[0_20px_24px_rgba(20,52,42,0.18)] transition-transform duration-700 group-hover:-translate-y-2"
                      />
                      <span className="absolute top-4 left-4 text-[9px] font-bold tracking-[0.18em] opacity-40" style={{ color: p.color.ink }}>
                        No. {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex flex-col p-6 pt-0 sm:py-7 sm:pr-7 sm:pl-0" style={{ color: p.color.ink }}>
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <span
                            key={n}
                            className="h-2 w-2 rounded-full border"
                            style={{
                              borderColor: p.color.ink,
                              background: n <= p.intensity ? p.color.ink : "transparent",
                              opacity: n <= p.intensity ? 0.8 : 0.22,
                            }}
                          />
                        ))}
                        <span className="ml-1 text-[9px] font-semibold tracking-[0.12em] uppercase opacity-45">
                          Intensity {p.intensity}/5
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl leading-tight font-bold tracking-tight">{p.name}</h3>
                      <p className="mt-2 text-[12.5px] leading-relaxed opacity-70">{p.description}</p>

                      <dl className="mt-4 space-y-1.5 text-[11px] opacity-65">
                        <div className="flex gap-1.5">
                          <dt className="font-semibold">Notes:</dt>
                          <dd>{p.notes.join(" · ")}</dd>
                        </div>
                        <div className="flex gap-1.5">
                          <dt className="shrink-0 font-semibold">Ingredients:</dt>
                          <dd className="line-clamp-2">{p.ingredients}</dd>
                        </div>
                      </dl>

                      <div className="mt-auto flex items-center justify-between pt-5">
                        <span className="text-[12px] font-bold">From ${p.prices?.["80g"].toFixed(2)}</span>
                        <Link
                          href={`/product/${p.slug}`}
                          className="rounded-full px-4 py-2 text-[9px] font-bold tracking-[0.14em] uppercase transition hover:opacity-80"
                          style={{ background: p.color.ink, color: p.color.tint }}
                        >
                          Shop now
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border hairline bg-paper p-6">
            <div>
              <h2 className="font-display text-xl font-bold tracking-tight">Can&apos;t choose? Don&apos;t.</h2>
              <p className="mt-1 text-[12px] text-forest/55">Build a custom box with any combination of the ten.</p>
            </div>
            <Link href="/build-a-box" className="btn btn-primary">
              Build your own box
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
