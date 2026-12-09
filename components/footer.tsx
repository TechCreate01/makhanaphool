import Link from "next/link";
import { Logo } from "./logo";
import { CurrencySelect } from "./currency-select";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "Shop all", href: "/shop" },
      { label: "Our flavours", href: "/flavours" },
      { label: "Build your own box", href: "/build-a-box" },
      { label: "Gift boxes", href: "/gifts" },
      { label: "Subscriptions", href: "/account" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Our story", href: "/our-story" },
      { label: "Why makhana?", href: "/why-makhana" },
      { label: "Nutrition & allergens", href: "/legal/allergens" },
      { label: "Food safety", href: "/legal/food-safety" },
      { label: "Contact & FAQs", href: "/contact" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Shipping policy", href: "/legal/shipping" },
      { label: "Returns & refunds", href: "/legal/returns" },
      { label: "Customs & duties", href: "/legal/customs" },
      { label: "Track an order", href: "/account" },
      { label: "Corporate gifting", href: "/gifts" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/legal/privacy" },
      { label: "Terms & conditions", href: "/legal/terms" },
      { label: "Cookie policy", href: "/legal/cookies" },
      { label: "Admin dashboard", href: "/admin" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-forest text-cream">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/60">
              Premium roasted makhana, seasoned with globally inspired flavours. Light, crunchy, and
              made for the way the world snacks now.
            </p>
            <div className="mt-7">
              <p className="eyebrow text-cream/40">Ship to</p>
              <p className="mt-2 text-sm text-cream/75">
                United States · United Kingdom · Canada · UAE · Australia · EU
              </p>
              <p className="mt-1 text-[10px] leading-relaxed text-cream/35">
                Additional destinations subject to import eligibility confirmation.
              </p>
            </div>
            <div className="mt-7 flex items-center gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/40">Currency</span>
              <CurrencySelect light compact />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">{col.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-[13px] text-cream/65 transition-colors hover:text-cream">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-cream/10 pt-6">
          <p className="text-[11px] text-cream/40">© {new Date().getFullYear()} MakhanaPhool. All rights reserved.</p>
          <div className="flex items-center gap-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-cream/50">
            <span>Instagram</span>
            <span>TikTok</span>
            <span>LinkedIn</span>
            <span>Pinterest</span>
          </div>
        </div>

        <p className="mt-8 rounded-xl border border-cream/10 bg-cream/[0.03] p-4 text-[10px] leading-relaxed text-cream/40">
          <strong className="font-semibold text-cream/60">Preview build.</strong> Product photography is
          illustrative. Prices, nutritional values, dietary claims (marked †), reviews and delivery windows are
          placeholders pending verification and must be replaced before trading. Online payments are not yet
          connected; orders placed in this build are recorded as reservations only.
        </p>
      </div>
    </footer>
  );
}
