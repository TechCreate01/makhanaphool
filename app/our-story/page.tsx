import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { asset } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "MakhanaPhool began with a pond in Bihar, a family roasting recipe and a simple question: why isn't the world snacking on this? Read how we built a premium makhana brand for international shelves.",
  alternates: { canonical: "/our-story" },
};

const timeline = [
  {
    year: "The pond",
    title: "It starts in Bihar",
    copy: "Makhana is grown in the stagnant ponds of the Mithila region of Bihar, India. Farmers wade in to harvest prickly lotus seed pods by hand — a crop that has supported families there for generations.",
  },
  {
    year: "The kitchen",
    title: "A family roast",
    copy: "Our founder grew up with makhana roasted on a clay stove and finished with salt and ghee. It was the snack at every table, every festival, every ordinary afternoon.",
  },
  {
    year: "The question",
    title: "Why isn't this everywhere?",
    copy: "In 2023, working between Delhi and London, we kept buying imported crisps because the makhana we found abroad was stale, bland or badly packaged. We thought the base deserved better.",
  },
  {
    year: "The first roast",
    title: "Twelve months of testing",
    copy: "We built a small roasting line, worked with a flavour chef and threw out hundreds of batches. The rule was simple: the seasoning must earn its place on a very light canvas.",
  },
  {
    year: "Now",
    title: "Built for the world",
    copy: "MakhanaPhool is designed for international shelves from day one — flavour-forward, clean-label, and labelled for the markets we actually ship to.",
  },
];

export default function OurStoryPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-cream">
        <div className="grid lg:grid-cols-2">
          <div className="flex items-center px-5 py-16 md:px-12 lg:py-24 lg:pl-[max(2.5rem,calc((100vw-84rem)/2+2.5rem))]">
            <div className="max-w-xl">
              <p className="eyebrow text-forest/45">Our story</p>
              <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.92] font-bold tracking-tight">
                A pond in Bihar.
                <br /> A shelf near you.
              </h1>
              <p className="mt-6 text-[15px] leading-relaxed text-forest/65">
                MakhanaPhool is a premium flavoured makhana brand built between India and Europe, with
                one ambition: to make this extraordinary little seed a normal part of snacking
                everywhere.
              </p>
            </div>
          </div>
          <div className="relative min-h-[22rem] lg:min-h-[38rem]">
            <Image
              src={asset("/images/roasting.jpg")}
              alt="Hands holding a bowl of freshly roasted makhana"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <p className="absolute bottom-3 left-4 text-[9px] tracking-[0.14em] text-cream/70 uppercase">
              Illustrative photography
            </p>
          </div>
        </div>
      </section>

      <section className="shell py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-forest/45">Where it comes from</p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.02] font-bold tracking-tight">
              An agricultural crop,
              <br /> not a manufactured snack.
            </h2>
          </Reveal>
          <Reveal delay={100} className="space-y-5 text-[15px] leading-relaxed text-forest/65">
            <p>
              Makhana — fox nuts, or popped lotus seeds — is the seed of the prickly water lily,
              <em> Euryale ferox</em>. It is grown in still, shallow ponds and harvested by hand. The
              seeds are dried, graded by size, then roasted and popped in hot sand or a dry pan until
              they crack open into pale, airy puffs.
            </p>
            <p>
              The work is seasonal, physical and largely done by smallholder families in India&apos;s
              Mithila region. It is also one of the few Indian crops with a genuinely global snack
              application: mild in flavour, crisp in texture, and naturally suited to seasoning.
            </p>
            <p>
              We buy graded seed directly from established processors in the region and pay for
              consistency, traceability and food-safety documentation — not simply the lowest price per
              kilo. Our sourcing relationships and any fair-trade claims will be published here in
              detail once independently audited.
            </p>
            <p className="rounded-xl border hairline bg-paper p-4 text-[11px] leading-relaxed text-forest/45">
              Sourcing statements are indicative of the intended supply chain and require supplier
              verification and audit before they can be used as marketing claims.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream-deep/50 py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-forest/45">How we got here</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1] font-bold tracking-tight">
              From a clay stove to
              <br /> a gift box.
            </h2>
          </Reveal>

          <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border hairline bg-forest/10 md:grid-cols-5">
            {timeline.map((item, i) => (
              <Reveal key={item.year} delay={i * 60} className="bg-paper">
                <li className="flex h-full flex-col p-6">
                  <span className="eyebrow text-gold">{item.year}</span>
                  <h3 className="mt-4 font-display text-lg leading-tight font-semibold">{item.title}</h3>
                  <p className="mt-3 text-[12px] leading-relaxed text-forest/55">{item.copy}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-2xl">
            <Image src={asset("/images/makhana-bowl.jpg")} alt="A bowl of roasted makhana" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
        <Reveal delay={100} className="order-1 lg:order-2">
          <p className="eyebrow text-forest/45">What we stand for</p>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.02] font-bold tracking-tight">
            Quality, without
            <br /> the theatre.
          </h2>
          <div className="mt-7 space-y-5">
            {[
              ["Real ingredients", "No artificial colours, no palm oil, no flavour enhancers hiding a bland base. If it is on the label, it is in the pack."],
              ["Small-batch control", "Every batch is roasted, seasoned and tasted before it is packed. We would rather run short than ship something we would not eat."],
              ["Honest labelling", "Allergens and ingredients are declared in the language and format each destination market requires — not translated after the fact."],
              ["Built to travel", "High-barrier resealable packaging, shelf-life testing and export documentation designed for international retail."],
            ].map(([title, copy]) => (
              <div key={title} className="border-t hairline pt-4">
                <h3 className="text-sm font-semibold">{title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-forest/60">{copy}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="shell pb-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-forest px-7 py-12 text-cream md:flex-row md:items-center md:px-12">
          <div>
            <p className="eyebrow text-gold">The next chapter</p>
            <h2 className="mt-3 max-w-lg font-display text-2xl leading-tight font-bold tracking-tight md:text-3xl">
              We are building this for the long haul — one flavour, one market, one honest pack at a time.
            </h2>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/shop" className="btn btn-light">Shop the range</Link>
            <Link href="/contact" className="btn border border-cream/30 text-cream hover:bg-cream hover:text-forest">Talk to us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
