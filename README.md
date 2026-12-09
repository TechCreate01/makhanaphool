# MakhanaPhool

Premium flavoured makhana storefront built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start
```

## What is implemented

- **Pages** — homepage with all sections, shop with category filters + sorting, product detail (sizes, tabs, reviews, related, sticky mobile add-to-cart), flavours, build-a-box builder, story, why makhana, gifting + corporate enquiry, contact + FAQs, 8 legal documents, 404.
- **Commerce** — persistent cart drawer and basket page, quantity editing, discount codes (`WELCOME10`, `MAKHANA15`, `FIRSTCRUNCH`, `FREESHIP`), free-shipping threshold, currency switcher (7 currencies, indicative rates), country-based shipping rates and estimates, checkout with validation, order reservation + confirmation page, local account (orders, address, subscription preferences, wishlist), admin dashboard (orders, stock, discounts, customers, reviews, CSV export).
- **Brand system** — cream/forest/olive/gold palette, Bricolage Grotesque + Manrope, generated packaging visuals (SVG) and illustrative photography, motion with reduced-motion support, keyboard/tab accessible navigation.
- **SEO** — per-page metadata, canonical URLs, Product/Organization/WebSite JSON-LD, sitemap, robots, semantic headings and alt text.
- **Marketing hooks** — GA4 and Meta Pixel load only when env IDs are set; welcome offer popup; newsletter capture; social placeholder tiles.

## Deliberate preview limitations

This build has **no backend**. Cart, orders, account, subscribers and enquiries are stored in the browser's `localStorage`; the admin passcode gate is client-side only. **No payment gateway is connected** and no card fields are shown — checkout records a reservation and states clearly that nothing is charged. Before trading you must:

1. Connect a commerce backend (e.g. Shopify Storefront API or equivalent) for products, inventory, orders and customer auth.
2. Connect Stripe/PayPal (or regional providers) and server-side order creation with real confirmation emails.
3. Replace placeholder prices, nutrition, allergens, dietary claims (marked †), reviews, company details and shipping availability with verified data, per destination market.
4. Wire the newsletter to an email provider and install server-side admin auth.

`/admin` preview passcode: `makhana2026`.
