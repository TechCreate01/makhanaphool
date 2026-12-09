import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryForm } from "@/components/enquiry-form";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Contact & FAQs",
  description:
    "Contact MakhanaPhool about orders, ingredients, shipping or corporate gifting. Business email, WhatsApp, address and answers to common questions.",
  alternates: { canonical: "/contact" },
};

const faqs = [
  {
    q: "Where do you ship?",
    a: "We currently offer checkout to the US, UK, Canada, UAE, Australia, and much of the EU. Availability is confirmed at checkout for your destination. Additional markets are added as import eligibility and routes are confirmed.",
  },
  {
    q: "How long does delivery take?",
    a: "Orders dispatch within 1–2 business days. Tracked standard delivery is typically 3–8 business days depending on destination; express options are shown at checkout with live estimates. These are estimates, not guarantees.",
  },
  {
    q: "Who pays customs duties and taxes?",
    a: "For UK and EU standard shipping we aim to ship DDP where supported. For other destinations, import duties and taxes may be payable on delivery and are the recipient's responsibility. See the customs policy for detail.",
  },
  {
    q: "Are your products gluten-free and vegan?",
    a: "Makhana itself is gluten-free and plant-based. Some flavours contain dairy. Our dietary claims are pending third-party verification and are marked † throughout the site — always check the allergen statement on the pack you receive.",
  },
  {
    q: "What if my order arrives damaged?",
    a: "Email us within 48 hours with a photo of the pack and outer carton. We will replace or refund it. Full details are in the returns policy.",
  },
  {
    q: "Can I pause a subscription?",
    a: "Yes — subscriptions can be paused, skipped or cancelled from your account. Billing is not live in this preview build, so subscription sign-ups are saved as preferences only.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b hairline bg-cream-deep/50">
        <div className="shell py-14 md:py-20">
          <p className="eyebrow text-forest/45">Contact</p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.4rem,5.5vw,4.5rem)] leading-[0.95] font-bold tracking-tight">
            Talk to a human.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-forest/60">
            Order questions, ingredient details, wholesale enquiries or a note about a flavour you
            want us to make — we read everything.
          </p>
        </div>
      </section>

      <section className="shell py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-tight">Send a message</h2>
            <p className="mt-1.5 text-[12px] text-forest/50">We reply within two business days, Monday to Friday.</p>
            <div className="mt-7">
              <EnquiryForm mode="contact" />
            </div>
          </Reveal>

          <Reveal delay={100} className="space-y-6">
            <div className="rounded-2xl border hairline bg-paper p-6">
              <h2 className="eyebrow text-forest/45">Direct</h2>
              <dl className="mt-4 space-y-4 text-[13px]">
                <div>
                  <dt className="text-[10px] font-semibold tracking-[0.12em] text-forest/40 uppercase">Email</dt>
                  <dd className="mt-1 font-medium">hello@makhanaphool.com</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold tracking-[0.12em] text-forest/40 uppercase">WhatsApp</dt>
                  <dd className="mt-1 text-forest/65">+91 00000 00000 <span className="text-forest/35">(number pending)</span></dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold tracking-[0.12em] text-forest/40 uppercase">Registered address</dt>
                  <dd className="mt-1 leading-relaxed text-forest/65">
                    MakhanaPhool Foods Pvt. Ltd.<br />
                    Address to be confirmed<br />
                    Darbhanga, Bihar, India
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold tracking-[0.12em] text-forest/40 uppercase">Hours</dt>
                  <dd className="mt-1 text-forest/65">Mon–Fri, 09:00–18:00 IST</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border hairline bg-paper p-6">
              <h2 className="eyebrow text-forest/45">Quick links</h2>
              <ul className="mt-4 space-y-2.5 text-[13px]">
                {[
                  ["Track an order", "/account"],
                  ["Shipping policy", "/legal/shipping"],
                  ["Returns & refunds", "/legal/returns"],
                  ["Allergen information", "/legal/allergens"],
                  ["Corporate gifting", "/gifts"],
                ].map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="text-forest/65 underline-offset-4 hover:text-forest hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex gap-3 border-t hairline pt-4 text-[10px] font-semibold tracking-[0.14em] text-forest/45 uppercase">
                <span>Instagram</span>
                <span>TikTok</span>
                <span>LinkedIn</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream-deep/50 py-14 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="eyebrow text-forest/45">FAQs</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight">Before you write</h2>
          </div>
          <div className="divide-y hairline border-t hairline">
            {faqs.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold">
                  {f.q}
                  <span className="text-forest/35 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-[13px] leading-relaxed text-forest/60">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
