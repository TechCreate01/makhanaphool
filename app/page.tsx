import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { allProducts, bundles, products } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { FlavourExplorer } from "@/components/flavour-explorer";
import { NewsletterForm } from "@/components/newsletter-form";
import { WelcomePopup } from "@/components/welcome-popup";
import { Reveal } from "@/components/reveal";
import { Stars } from "@/components/stars";
import { Pouch } from "@/components/pouch";
import { asset } from "@/lib/site";

export const metadata: Metadata = {
  title: "A Better Way to Snack",
  description:
    "Premium roasted makhana in ten globally inspired flavours. Light, crunchy, small-batch snacking — delivered from India to the US, UK, Canada, UAE, Australia and the EU.",
  alternates: { canonical: "/" },
};

const benefits = [
  { title: "Light & crunchy", copy: "Airy puffs with a clean, lasting snap — never heavy." },
  { title: "Roasted, not fried", copy: "Slow-roasted in small batches for an even golden finish." },
  { title: "Plant-based†", copy: "Made from popped lotus seeds and seasonings. No dairy in our classic range." },
  { title: "Gluten-free†", copy: "Naturally gluten-free recipe, handled in a controlled facility." },
  { title: "Everyday snacking", copy: "Sized for desks, bags, flights and lunchboxes." },
];

const occasions = [
  { title: "Office breaks", copy: "The 3pm handful that doesn't end in a sugar crash.", icon: "desk" },
  { title: "Travel", copy: "Light, resealable packs that survive a carry-on.", icon: "plane" },
  { title: "Movie nights", copy: "A big bowl, a shared pack, no greasy fingers.", icon: "film" },
  { title: "Post-workout", copy: "Crunch and a little salt after the last set.", icon: "pulse" },
  { title: "Everyday cravings", copy: "Something to reach for that you don't have to think about.", icon: "bowl" },
];

const craft = [
  {
    n: "01",
    title: "Sourced at the pond",
    copy: "Lotus seeds are harvested by farming families in Bihar, India — the heartland of makhana — and graded by hand before anything else happens.",
  },
  {
    n: "02",
    title: "Roasted, not fried",
    copy: "Low and slow, in small batches, until each puff is dry, crisp and golden. No oil bath, no shortcuts.",
  },
  {
    n: "03",
    title: "Seasoned with intent",
    copy: "Real spice blends, aged cheese powders and single-origin cocoa. Tumbled, never sprayed, for even flavour in every handful.",
  },
  {
    n: "04",
    title: "Packed for the journey",
    copy: "High-barrier, resealable pouches that protect the crunch across borders — with labelling built for each destination market.",
  },
];

const testimonials = [
  {
    quote:
      "I expected styrofoam and got something closer to a fine rice cracker. The pink salt is dangerously easy to finish.",
    name: "Amelia R.",
    detail: "London, UK",
    rating: 5,
  },
  {
    quote:
      "The Cream & Onion has replaced crisps in our house entirely. My kids think it's a treat; I know it's a smarter snack.",
    name: "Hannah W.",
    detail: "Austin, US",
    rating: 5,
  },
  {
    quote:
      "Gifted the discovery box to three clients and kept one. The packaging does the talking — it feels like a real brand.",
    name: "Omar A.",
    detail: "Dubai, UAE",
    rating: 5,
  },
];

function OccasionIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    desk: <path d="M4 19h24M7 19V9h18v10M12 9V5h8v4" />,
    plane: <path d="M16 4l2 9 8 5v3l-8-2-2 5-2-1v-4l-6 2v-3l6-5 2-9z" />,
    film: <><rect x="5" y="8" width="22" height="16" rx="2" /><path d="M5 13h22M10 8v16M22 8v16" /></>,
    pulse: <path d="M3 18h6l3-9 4 14 3-8h10" />,
    bowl: <><path d="M5 15h22a11 11 0 01-22 0z" /><path d="M16 11c0-3 2-5 5-6" /></>,
  };
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export default function HomePage() {
  const bestsellers = products.filter((p) => p.bestseller).slice(0, 4);

  return (
    <>
      <WelcomePopup />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-cream">
        <div className="relative h-[74vh] min-h-[540px] w-full lg:h-[calc(100svh-7rem)]">
          <Image
            src={asset("/images/hero-pouches.jpg")}
            alt="MakhanaPhool premium roasted makhana pouches on a warm cream surface"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[68%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-cream/95 via-cream/75 to-transparent lg:bg-gradient-to-r lg:from-cream lg:via-cream/85 lg:to-transparent" />

          <div className="absolute inset-0">
            <div className="shell flex h-full items-center">
              <div className="max-w-2xl pt-6">
                <p className="eyebrow flex items-center gap-3 text-forest/55">
                  <span className="h-px w-8 bg-forest/30" />
                  Small-batch roasted · Ten flavours
                </p>
                <h1 className="mt-5 font-display text-[clamp(2.9rem,7.4vw,5.6rem)] leading-[0.9] font-bold tracking-[-0.035em] text-forest">
                  A better
                  <br />
                  way to{" "}
                  <span className="relative inline-block">
                    snack.
                    <svg className="absolute -bottom-2 left-0 w-full text-gold" height="12" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M2 8c40-6 100-7 196-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  </span>
                </h1>
                <p className="mt-7 max-w-md text-[15px] leading-relaxed text-forest/70">
                  Discover the crunch of premium makhana, thoughtfully roasted and seasoned with
                  globally inspired flavours. Light, plant-based and made for the everyday handful.
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Link href="/shop" className="btn btn-primary">
                    Shop all flavours
                    <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true">
                      <path d="M2 7h9M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </Link>
                  <Link href="/why-makhana" className="btn btn-outline">
                    Discover makhana
                  </Link>
                </div>

                <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-forest/12 pt-6">
                  {[
                    ["10", "Signature flavours"],
                    ["0", "Deep-fried packs"],
                    ["6", "Markets served"],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <dt className="font-display text-2xl font-bold text-forest">{value}</dt>
                      <dd className="mt-0.5 text-[10px] font-semibold tracking-[0.14em] text-forest/45 uppercase">{label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          <div className="absolute right-6 bottom-8 hidden flex-col items-center lg:flex">
            <div className="relative grid h-32 w-32 place-items-center rounded-full border border-forest/20 bg-cream/70 text-center backdrop-blur">
              <div>
                <p className="font-display text-3xl leading-none font-bold text-forest">4.9</p>
                <Stars rating={4.9} size={10} />
                <p className="mt-1 text-[8px] font-semibold tracking-[0.16em] text-forest/45 uppercase">Sample reviews</p>
              </div>
            </div>
            <div className="mt-6 h-16 w-px bg-forest/15" />
            <p className="mt-3 text-[9px] font-semibold tracking-[0.2em] text-forest/40 uppercase">Scroll</p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-y hairline bg-paper">
        <div className="shell grid gap-x-8 gap-y-8 py-10 sm:grid-cols-2 lg:grid-cols-5">
          {benefits.map((b) => (
            <div key={b.title} className="flex gap-3">
              <svg width="18" height="18" viewBox="0 0 20 20" className="mt-0.5 shrink-0 text-gold" aria-hidden="true">
                <circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                <path d="M6.5 10.5l2.3 2.3 4.7-5.1" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <div>
                <h2 className="text-[11px] font-bold tracking-[0.12em] text-forest uppercase">{b.title}</h2>
                <p className="mt-1 text-[12px] leading-relaxed text-forest/55">{b.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="shell py-20 md:py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-forest/45">The shortlist</p>
            <h2 className="mt-3 max-w-xl font-display text-[clamp(2rem,4vw,3.25rem)] leading-[0.98] font-bold tracking-tight">
              The packs people reorder.
            </h2>
          </div>
          <Link href="/shop" className="group inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] text-forest uppercase">
            Shop all ten
            <span className="h-px w-6 bg-forest transition-all group-hover:w-10" />
          </Link>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
          {bestsellers.map((p, i) => (
            <Reveal key={p.slug} delay={i * 70}>
              <ProductCard product={p} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Brand introduction */}
      <section className="bg-cream-deep/60 py-20 md:py-28">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[14rem] rounded-b-2xl">
              <Image
                src={asset("/images/makhana-bowl.jpg")}
                alt="Roasted makhana in an olive ceramic bowl"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -right-4 bottom-8 w-40 rotate-2 rounded-xl bg-paper p-4 shadow-xl md:-right-8 md:w-48">
              <p className="font-display text-4xl leading-none font-bold text-forest">3</p>
              <p className="mt-1 text-[10px] leading-snug font-semibold tracking-[0.1em] text-forest/50 uppercase">
                ingredients in every classic pack
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="eyebrow text-forest/45">What is makhana?</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] font-bold tracking-tight">
              An ancient seed.
              <br />
              A very modern snack.
            </h2>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-forest/65">
              Makhana — also called fox nuts or popped lotus seeds — has been eaten across India for
              centuries. It is harvested from ponds, dried, roasted and popped into something
              startlingly light.
            </p>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-forest/65">
              We happen to think it is one of the most interesting snack bases in the world: neutral
              enough to carry big flavour, airy enough to eat by the handful, and naturally
              plant-based. So we built a brand around it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/our-story" className="btn btn-primary">
                Our story
              </Link>
              <Link href="/why-makhana" className="btn btn-outline">
                Why makhana?
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Flavour experience */}
      <section className="shell py-20 md:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-forest/45">The flavour experience</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1] font-bold tracking-tight">
            Ten flavours. No filler.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-forest/60">
            From a whisper of Himalayan salt to a full peri peri burn — pick a flavour to see what is
            inside the pack. <span className="text-forest/40">Flavour range shown as proposed concepts pending final production confirmation.</span>
          </p>
        </Reveal>
        <Reveal delay={100} className="mt-12">
          <FlavourExplorer />
        </Reveal>
      </section>

      {/* Craft */}
      <section className="bg-forest py-20 text-cream md:py-28">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-gold">Why choose our makhana</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1] font-bold tracking-tight text-cream">
              Nothing between you
              <br /> and the crunch.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/60">
              Four things we refuse to compromise on: where it comes from, how it is roasted, how it
              is seasoned, and how it arrives.
            </p>
            <div className="relative mt-10 hidden aspect-[5/4] overflow-hidden rounded-t-[9rem] rounded-b-xl lg:block">
              <Image
                src={asset("/images/roasting.jpg")}
                alt="Hands holding a bowl of freshly roasted makhana"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={100} className="flex flex-col justify-center">
            <ol className="divide-y divide-cream/12 border-y border-cream/12">
              {craft.map((item) => (
                <li key={item.n} className="grid gap-3 py-6 sm:grid-cols-[3.5rem_1fr]">
                  <span className="font-display text-sm font-bold tracking-[0.18em] text-gold/80">{item.n}</span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-cream">{item.title}</h3>
                    <p className="mt-2 max-w-md text-[13px] leading-relaxed text-cream/55">{item.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/why-makhana" className="btn btn-light">
                How it&apos;s made
              </Link>
              <span className="text-[10px] leading-relaxed text-cream/40">† Dietary claims pending third-party verification.</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Occasions */}
      <section className="shell py-20 md:py-28">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-forest/45">Snack occasions</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1] font-bold tracking-tight">
            Built for the in-between moments.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border hairline bg-forest/10 sm:grid-cols-2 lg:grid-cols-5">
          {occasions.map((o, i) => (
            <Reveal key={o.title} delay={i * 60} className="bg-paper">
              <div className="group flex h-full flex-col gap-4 p-6 transition-colors hover:bg-cream">
                <span className="text-forest/55 transition-colors group-hover:text-forest">
                  <OccasionIcon name={o.icon} />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold">{o.title}</h3>
                  <p className="mt-2 text-[12px] leading-relaxed text-forest/55">{o.copy}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Bundles */}
      <section className="bg-cream-deep/60 py-20 md:py-28">
        <div className="shell">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-forest/45">Bundles &amp; boxes</p>
              <h2 className="mt-3 max-w-xl font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1] font-bold tracking-tight">
                Buy the box, not the bag.
              </h2>
            </div>
            <Link href="/build-a-box" className="group inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] text-forest uppercase">
              Build your own
              <span className="h-px w-6 bg-forest transition-all group-hover:w-10" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bundles.map((b, i) => (
              <Reveal key={b.slug} delay={i * 70}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border hairline bg-paper">
                  <div className="relative flex h-40 items-end justify-center overflow-hidden bg-forest/[0.04]">
                    <div className="flex items-end gap-1 pb-4">
                      {products.slice(i, i + 3).map((p) => (
                        <Pouch
                          key={p.slug}
                          name={p.name}
                          color={p.color}
                          weight=""
                          className="h-24 w-auto transition-transform duration-500 group-hover:-translate-y-1.5"
                        />
                      ))}
                    </div>
                    <span className="absolute top-4 left-4 text-[9px] font-bold tracking-[0.16em] text-forest/40 uppercase">
                      {b.count} packs
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg leading-tight font-semibold">{b.name}</h3>
                    <p className="mt-2 text-[12px] leading-relaxed text-forest/55">{b.tagline}</p>
                    <ul className="mt-3 space-y-1">
                      {b.includes.slice(0, 2).map((inc) => (
                        <li key={inc} className="text-[11px] text-forest/45">· {inc}</li>
                      ))}
                    </ul>
                    <div className="mt-auto flex items-end justify-between pt-5">
                      <div>
                        <p className="font-display text-lg font-bold">${b.price}</p>
                        {b.compareAt && <p className="text-[10px] text-forest/35 line-through">${b.compareAt}</p>}
                      </div>
                      <Link href={`/product/${b.slug}`} className="rounded-full border border-forest/20 px-3 py-2 text-[9px] font-bold tracking-[0.12em] uppercase transition hover:bg-forest hover:text-cream">
                        Details
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-[10px] text-forest/35">Prices shown in USD. Displayed prices convert at indicative rates.</p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="shell py-20 md:py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-forest/45">Word of mouth</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1] font-bold tracking-tight">
              Crumbs on the desk,
              <br /> kind words in the inbox.
            </h2>
          </div>
          <p className="max-w-xs text-[10px] leading-relaxed text-forest/35">
            Sample reviews shown for layout purposes. Verified customer reviews replace these before launch.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <figure className="flex h-full flex-col rounded-2xl border hairline bg-paper p-7">
                <Stars rating={t.rating} size={13} />
                <blockquote className="mt-5 flex-1 font-display text-[17px] leading-snug font-medium tracking-tight text-forest/85">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t hairline pt-4">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-forest text-[10px] font-bold text-cream">
                    {t.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold">{t.name}</p>
                    <p className="text-[10px] text-forest/45">{t.detail}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Instagram */}
      <section className="shell pb-20 md:pb-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-forest/45">@makhanaphool</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight">From the feed</h2>
          </div>
          <p className="text-[10px] text-forest/35">Placeholder tiles — connect Instagram for the live feed.</p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {[
            { src: asset("/images/makhana-bowl.jpg"), alt: "Close-up of roasted makhana" },
            { src: asset("/images/roasting.jpg"), alt: "Makhana roasting process" },
            { src: asset("/images/gift-box.jpg"), alt: "Gift box of makhana" },
            { src: asset("/images/hero-pouches.jpg"), alt: "MakhanaPhool pouches" },
          ].map((img) => (
            <div key={img.src} className="group relative aspect-square overflow-hidden rounded-lg">
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 640px) 20vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          ))}
          <div className="grid aspect-square place-items-center overflow-hidden rounded-lg bg-forest">
            <Pouch name="Peri Peri" color={products[1].color} className="h-[85%] w-auto" />
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="shell pb-20 md:pb-28">
        <Reveal className="relative overflow-hidden rounded-3xl bg-forest px-6 py-14 text-cream md:px-14 md:py-16">
          <div className="absolute -top-16 -right-10 h-64 w-64 rounded-full border border-cream/10" />
          <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full border border-cream/10" />
          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow text-gold">The mailing list</p>
              <h2 className="mt-4 max-w-md font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.02] font-bold tracking-tight">
                New flavours, first. Usually before the shop.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/60">
                A fortnightly note: what we are roasting, what we are testing, and the occasional
                subscriber-only box.
              </p>
            </div>
            <div className="lg:justify-self-end">
              <NewsletterForm variant="dark" />
            </div>
          </div>
        </Reveal>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "MakhanaPhool bestsellers",
            itemListElement: allProducts.slice(0, 6).map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.name,
              url: `/product/${p.slug}`,
            })),
          }),
        }}
      />
    </>
  );
}
