import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { asset } from "@/lib/site";

export const metadata: Metadata = {
  title: "Why Makhana?",
  description:
    "What are fox nuts? How is makhana grown, roasted and flavoured? An honest guide to makhana nutrition, texture and everyday snacking — with claims clearly marked as unverified.",
  alternates: { canonical: "/why-makhana" },
};

const steps = [
  { n: "01", title: "Harvest", copy: "Lotus seed pods are collected by hand from shallow ponds, usually in late summer and autumn." },
  { n: "02", title: "Dry & grade", copy: "Seeds are sun-dried, shelled and graded by size. Larger, unbroken seeds command the best prices." },
  { n: "03", title: "Roast", copy: "Seeds are roasted in hot sand or a dry pan until they pop into pale, airy puffs. No frying." },
  { n: "04", title: "Season", copy: "Blends are tumbled onto the warm puffs for even coverage, then cooled quickly to lock in the crunch." },
  { n: "05", title: "Pack", copy: "Filled into high-barrier, resealable pouches with a nitrogen flush to protect texture in transit." },
];

const nutrition = [
  ["Energy", "347 kcal"],
  ["Fat", "3.1 g"],
  ["Saturated fat", "0.6 g"],
  ["Carbohydrate", "68.4 g"],
  ["Sugars", "2.4 g"],
  ["Fibre", "7.6 g"],
  ["Protein", "10.2 g"],
  ["Salt", "0.9 g"],
];

export default function WhyMakhanaPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b hairline">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex items-center px-5 py-16 md:px-12 md:py-24 lg:pl-[max(2.5rem,calc((100vw-84rem)/2+2.5rem))]">
            <div className="max-w-xl">
              <p className="eyebrow text-forest/45">The ingredient</p>
              <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.92] font-bold tracking-tight">
                What is
                <br /> makhana?
              </h1>
              <p className="mt-6 text-[15px] leading-relaxed text-forest/65">
                Makhana are popped lotus seeds — small, pale puffs with an airy crunch and a very mild,
                gently nutty flavour. They have been eaten in India for centuries, and they are finally
                getting the flavour treatment they deserve.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/shop" className="btn btn-primary">Taste it</Link>
                <Link href="/flavours" className="btn btn-outline">Our flavours</Link>
              </div>
            </div>
          </div>
          <div className="relative min-h-[20rem] lg:min-h-[34rem]">
            <Image src={asset("/images/makhana-bowl.jpg")} alt="Roasted makhana in a bowl" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="shell py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-forest/45">Also known as</p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.02] font-bold tracking-tight">
              Fox nuts. Lotus seeds.
              <br /> Makhana.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-forest/60">
              In India it is makhana. In English it is often sold as fox nuts, lotus seeds or
              <em> gorgon nut</em>. It is a seed from an aquatic plant — not a nut, and not a grain —
              despite the confusing nickname.
            </p>
          </Reveal>
          <Reveal delay={100} className="grid gap-4 sm:grid-cols-2">
            {[
              ["Naturally gluten-free", "The seed contains no gluten. Our facility still handles other ingredients, so allergen statements on pack are what matter.", "† pending verification"],
              ["Plant-based", "Makhana itself is a plant seed. Some flavours include dairy (cheddar, cream, caramel) — check each pack.", "† pending verification"],
              ["Light texture", "Popped, not fried. A typical 80g pack is a genuinely large volume of snack for the weight.", ""],
              ["Neutral base", "Mild enough to carry bold seasoning without the flavour fighting a fried-oil base.", ""],
            ].map(([title, copy, note]) => (
              <div key={title} className="rounded-2xl border hairline bg-paper p-5">
                <h3 className="font-display text-base font-semibold">{title}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-forest/55">{copy}</p>
                {note && <p className="mt-3 text-[9px] font-semibold tracking-[0.1em] text-forest/30 uppercase">{note}</p>}
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-forest py-16 text-cream md:py-24">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-gold">From pond to pouch</p>
            <h2 className="mt-3 max-w-2xl font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1] font-bold tracking-tight">
              Five steps. No oil bath.
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-cream/10 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 60} className="bg-forest">
                <li className="flex h-full flex-col border-t border-cream/10 p-6 lg:border-t-0">
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-gold/80">{s.n}</span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-cream">{s.title}</h3>
                  <p className="mt-2 text-[12px] leading-relaxed text-cream/55">{s.copy}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-forest/45">Nutrition</p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.02] font-bold tracking-tight">
              What is actually
              <br /> in the pack.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-forest/60">
              Per 100g, for the plain roasted base before flavouring. Nutrition varies by flavour —
              always read the pack in your hand.
            </p>
            <p className="mt-5 rounded-xl border border-[#c98a6a]/40 bg-[#f6e8df] p-4 text-[11px] leading-relaxed text-[#6b3a24]">
              <strong>Illustrative nutrition.</strong> These figures are development estimates, not
              laboratory-tested values, and must not be used for health claims or medical decisions. No
              health claims are made on this site. Replace with verified per-market analysis before
              selling.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <table className="w-full border-t hairline text-sm">
              <caption className="sr-only">Indicative nutrition per 100g</caption>
              <tbody>
                {nutrition.map(([label, value]) => (
                  <tr key={label} className="border-b hairline">
                    <th scope="row" className="py-3 text-left font-medium text-forest/60">{label}</th>
                    <td className="py-3 text-right font-semibold">{value}</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="pt-3 text-left text-[11px] font-medium text-forest/40">Reference intake</th>
                  <td className="pt-3 text-right text-[11px] text-forest/40">Per 30g serving: 104 kcal</td>
                </tr>
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream-deep/50 py-16 md:py-24">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-forest/45">How to eat it</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1] font-bold tracking-tight">
              Straight from the bag
              <br /> is a valid strategy.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["By the handful", "The default. Light enough that a small bowl goes a long way."],
              ["On a snack board", "Pink Salt and Cheddar alongside olives, cured meat and hard cheese."],
              ["In a lunchbox", "Portion into a 30g reusable pot; stays crisp for hours."],
              ["After the gym", "Chilli Lime or Pink Salt for a savoury, crunchy hit."],
            ].map(([title, copy], i) => (
              <Reveal key={title} delay={i * 60} className="rounded-2xl border hairline bg-paper p-6">
                <h3 className="font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-forest/55">{copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="eyebrow text-forest/45">Good questions</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight">Makhana, explained</h2>
          </Reveal>
          <Reveal delay={80} className="divide-y hairline border-t hairline">
            {[
              ["Is makhana a nut?", "No. It is the seed of an aquatic plant. It is called a 'fox nut' in English, but it is not a tree nut. Our facility handles dairy, mustard, sesame and nuts, so cross-contamination warnings still apply."],
              ["Is it fried?", "Ours is not. The seeds are dry-roasted and popped, then tumbled with seasoning. Some commercial makhana is fried — check the pack if that matters to you."],
              ["Does it taste like popcorn?", "Closer to a light rice cracker or a very airy crisp. The texture is crisper and drier than popcorn, with less sweetness."],
              ["How long does it stay fresh?", "We recommend eating within four weeks of opening. Keep the pouch sealed and away from heat and humidity."],
              ["Is it suitable for children?", "It is a whole-food snack, but the puffs and seasoning can be a choking risk for very young children. Use judgement and follow local guidance."],
            ].map(([q, a]) => (
              <details key={q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold">
                  {q}
                  <span className="text-forest/35 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-[13px] leading-relaxed text-forest/60">{a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
