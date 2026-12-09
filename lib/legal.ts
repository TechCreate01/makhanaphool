export type LegalDoc = {
  slug: string;
  title: string;
  updated: string;
  intro: string;
  sections: { heading: string; body: string[]; list?: string[] }[];
};

const entity = "MakhanaPhool Foods [entity details to be confirmed]";

export const legalDocs: LegalDoc[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    updated: "1 December 2026",
    intro:
      "This policy explains what personal data we collect when you browse or order from MakhanaPhool, why we collect it, how long we keep it and the rights you have. It is a working draft and must be reviewed for each market we sell into, including UK GDPR, EU GDPR, CCPA/CPRA, PIPEDA and UAE data protection law.",
    sections: [
      {
        heading: "Who we are",
        body: [
          `${entity} is the data controller for personal data collected through this website. Our contact address for privacy matters is privacy@makhanaphool.com. Company number and registered office are to be confirmed before launch.`,
        ],
      },
      {
        heading: "What we collect",
        body: ["We collect only what we need to fulfil an order, answer a question or improve the store:"],
        list: [
          "Identity and contact data — name, email address, phone number.",
          "Delivery data — shipping and billing addresses, delivery notes.",
          "Order data — products, quantities, amounts, currency and order status.",
          "Transaction data — records of payments, handled by our payment processor. We never store full card numbers.",
          "Technical data — IP address, device and browser type, pages visited, approximate location derived from IP.",
          "Marketing data — email preferences, newsletter consent and referral details.",
        ],
      },
      {
        heading: "Why we use it",
        body: [
          "We process personal data to perform our contract with you (taking payment, shipping orders, providing support), to comply with legal obligations (tax, food traceability, customs), and for our legitimate interests in running and improving a secure store. Where consent is required — for example marketing emails or non-essential cookies — we ask for it separately and you may withdraw it at any time.",
        ],
      },
      {
        heading: "Sharing",
        body: [
          "We share data with service providers who help us operate: payment processors, shipping carriers, customs brokers, email and analytics providers, and our e-commerce platform. These providers act under contract and may only use data for the services they provide. We do not sell personal data.",
          "International orders necessarily involve transferring delivery data to carriers and customs authorities in the destination country.",
        ],
      },
      {
        heading: "Retention",
        body: [
          "Order and tax records are retained for the period required by law in the relevant jurisdiction (typically six to ten years). Marketing data is kept until you unsubscribe, plus a short suppression record. Support correspondence is kept for up to two years.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "Depending on where you live, you may have the right to access, correct, delete, restrict or object to processing of your data, to data portability, and to withdraw consent. You also have the right to complain to your local supervisory authority.",
          "To exercise a right, email privacy@makhanaphool.com. We respond within one month, or the period required locally. We will need to verify your identity before acting on a request.",
        ],
      },
      {
        heading: "Security",
        body: [
          "We use HTTPS across the site, access controls on administrative systems, and reputable processors for payments. No system is perfectly secure; if a breach affects your rights we will notify you and the relevant regulator as required by law.",
        ],
      },
      {
        heading: "Children",
        body: ["Our store is not directed at children under 16 and we do not knowingly collect their data."],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms & Conditions",
    updated: "1 December 2026",
    intro:
      "These terms govern your use of this website and any order you place. They are a development draft and require review by qualified counsel in each jurisdiction before trading.",
    sections: [
      {
        heading: "About these terms",
        body: [
          `The website is operated by ${entity}. By placing an order you agree to these terms, our shipping policy, returns policy and privacy policy. If you do not agree, please do not order.`,
        ],
      },
      {
        heading: "Products and descriptions",
        body: [
          "We describe our products as accurately as we can. Photography is illustrative and packaging may change. Nutritional information, allergen declarations and dietary claims must always be read from the pack you receive; where this website and the pack differ, the pack governs.",
          "Products are food items and are not medicines. Nothing on this site is medical or dietary advice.",
        ],
      },
      {
        heading: "Pricing and availability",
        body: [
          "Prices are shown in your selected display currency using indicative exchange rates; settlement is in the currency shown at checkout. Prices exclude duties and taxes unless expressly stated. We may correct pricing errors before dispatch and will contact you if the corrected price differs materially.",
          "All products are subject to availability. If an item is unavailable after you order, we will offer a substitute, a partial refund or a full cancellation.",
        ],
      },
      {
        heading: "Orders and acceptance",
        body: [
          "Your order is an offer to buy. Our acceptance occurs when we dispatch the goods, or when we send a dispatch confirmation. A reservation or acknowledgement email is not acceptance.",
        ],
      },
      {
        heading: "International orders",
        body: [
          "You are responsible for ensuring the products may lawfully be imported into your destination and for paying applicable import duties, taxes and fees unless your order is explicitly shipped duty-paid. We may refuse or cancel orders where import eligibility cannot be confirmed, and refund amounts received.",
        ],
      },
      {
        heading: "Intellectual property",
        body: [
          "The MakhanaPhool name, logo, copy, photography and packaging designs are our property or used under licence. You may not reproduce them commercially without written permission.",
        ],
      },
      {
        heading: "Liability",
        body: [
          "Nothing in these terms limits liability that cannot lawfully be limited, including for death or personal injury caused by negligence, or for fraud. Subject to that, our liability for any order is limited to the amount you paid for it. We are not liable for indirect or consequential loss.",
        ],
      },
      {
        heading: "Governing law",
        body: [
          "Governing law and the courts with jurisdiction are to be confirmed based on the operating entity's registered location. Mandatory consumer protections in your country of residence continue to apply.",
        ],
      },
    ],
  },
  {
    slug: "shipping",
    title: "Shipping Policy",
    updated: "1 December 2026",
    intro:
      "We ship from India to selected international markets. This policy explains dispatch times, estimates, tracking and what happens if something goes wrong in transit.",
    sections: [
      {
        heading: "Markets we serve",
        body: [
          "Checkout is currently enabled for the United States, United Kingdom, Canada, United Arab Emirates, Australia, and a number of EU member states. Availability is validated at checkout for your address.",
          "We do not promise delivery to any country until import eligibility and shipping routes for that destination are confirmed. Additional markets are added as they are verified.",
        ],
      },
      {
        heading: "Dispatch",
        body: [
          "Orders are roasted and packed in small batches. Dispatch typically takes one to two business days after a cleared payment. Orders placed on weekends or public holidays are processed on the next business day.",
        ],
      },
      {
        heading: "Rates and delivery estimates",
        body: [
          "Shipping cost is calculated at checkout based on destination and service. Tracked standard shipping is free on orders over US$65 equivalent. Estimates at checkout are indicative, not guaranteed: customs processing can add time.",
        ],
        list: [
          "United States: 2–4 business days standard, 1–2 express",
          "United Kingdom: 3–5 business days standard",
          "Canada: 4–6 business days standard",
          "EU: 3–6 business days standard (DDP where supported)",
          "UAE: 4–7 business days standard",
          "Australia / New Zealand: 5–8 business days standard",
        ],
      },
      {
        heading: "Tracking",
        body: [
          "A tracking number is emailed when the parcel is handed to the carrier and is also visible in your account. Tracking can take up to 24 hours to update after handover.",
        ],
      },
      {
        heading: "Duties and import charges",
        body: [
          "For destinations outside the UK and EU, import duties, taxes and handling fees may be charged on delivery and are payable by the recipient unless stated otherwise at checkout. Refused parcels are refunded less original shipping and any return costs, after deduction of charges incurred.",
        ],
      },
      {
        heading: "Lost, damaged or delayed parcels",
        body: [
          "If tracking shows no movement for ten business days, contact hello@makhanaphool.com and we will open a carrier investigation. If a parcel arrives damaged, send photographs of the outer carton and pack within 48 hours so we can replace or refund.",
        ],
      },
      {
        heading: "Food import compliance",
        body: [
          "Food products are subject to destination-specific labelling and import rules. Where a destination requires importer-of-record details, ingredient translations, shelf-life documentation or prior notification, these are prepared before dispatch. If we cannot meet a requirement, we will cancel and refund that order.",
        ],
      },
    ],
  },
  {
    slug: "returns",
    title: "Returns & Refund Policy",
    updated: "1 December 2026",
    intro:
      "Food safety rules limit returns of opened consumables. We still want you to be happy with the crunch — here is exactly what we cover.",
    sections: [
      {
        heading: "Freshness guarantee",
        body: [
          "If a pack arrives damaged, stale, mislabelled or not as described, contact hello@makhanaphool.com within 30 days of delivery with your order number and photographs. We will replace the item or refund it to the original payment method.",
        ],
      },
      {
        heading: "Change of mind",
        body: [
          "Because our products are food, unopened packs may only be returned where local consumer law requires it. Where returns are accepted, items must be unopened, in original packaging and returned within 14 days of delivery. Return shipping is paid by the customer unless the item was faulty.",
          "Gift boxes, personalised sleeves and custom bundles are not returnable unless faulty.",
        ],
      },
      {
        heading: "How refunds are processed",
        body: [
          "Approved refunds are issued to the original payment method within 5–10 business days of approval; bank processing times vary. Shipping fees are refunded only where the entire order was faulty, or where required by law.",
        ],
      },
      {
        heading: "Cancellations",
        body: [
          "Orders may be cancelled before dispatch for a full refund. Once dispatched, the return process above applies. Reservations placed in the preview build involve no payment and can be disregarded.",
        ],
      },
      {
        heading: "Your statutory rights",
        body: [
          "Nothing in this policy limits rights you have under mandatory consumer law in your country of residence, including the UK Consumer Rights Act, EU consumer protections, and applicable US state and Canadian provincial laws.",
        ],
      },
    ],
  },
  {
    slug: "cookies",
    title: "Cookie Policy",
    updated: "1 December 2026",
    intro:
      "We use a small number of cookies and similar technologies. This draft describes them and the controls available to you.",
    sections: [
      {
        heading: "What cookies we use",
        body: ["The current build sets no third-party cookies by default. When marketing and analytics tools are enabled, the following categories apply:"],
        list: [
          "Essential — cart contents, currency preference, session security. These cannot be switched off.",
          "Preferences — remembered language, country and subscription preference.",
          "Analytics — aggregated page and conversion measurement (Google Analytics 4), only where consent is given.",
          "Marketing — Meta Pixel and similar tools for measuring campaigns, only where consent is given.",
        ],
      },
      {
        heading: "Your controls",
        body: [
          "Where required by law, a consent banner blocks non-essential cookies until you accept. You can also clear or block cookies in your browser settings; this may break the cart and checkout. Marketing cookies can be controlled through your platform ad settings.",
        ],
      },
      {
        heading: "Local storage",
        body: [
          "This preview stores cart, account, order and preference data in your browser's local storage so the shopping experience works without a backend. Clearing site data removes it.",
        ],
      },
    ],
  },
  {
    slug: "allergens",
    title: "Allergen Information",
    updated: "1 December 2026",
    intro:
      "Allergen information must be accurate on every pack sold. This page summarises the intended declarations and is a placeholder until supplier specifications and label artwork are finalised.",
    sections: [
      {
        heading: "Declared allergens by flavour",
        body: ["The table below reflects development recipes, not final labels."],
        list: [
          "Himalayan Pink Salt, Peri Peri, Chilli Lime, Smoky BBQ — no declared allergens in the seasoning; packed in a facility handling milk, mustard, sesame and tree nuts.",
          "Cream & Onion, Sour Cream & Herbs, Cheddar Cheese, Tandoori Masala, Caramel Crunch — contain milk.",
          "Cheddar Cheese — contains milk and mustard.",
          "Dark Chocolate — may contain traces of milk and soy; check final label.",
        ],
      },
      {
        heading: "Cross-contamination",
        body: [
          "All packs are produced in a facility that handles milk, mustard, sesame and tree nuts. We do not currently operate a nut-free line. Anyone with a severe allergy should treat every pack as carrying a cross-contamination risk until the final facility audit is published.",
        ],
      },
      {
        heading: "Local labelling requirements",
        body: [
          "Allergen presentation differs by market — for example emphasised allergen text in the EU/UK, and 'contains' statements under US FALCPA. Final artwork is prepared per destination market and reviewed before sale.",
        ],
      },
    ],
  },
  {
    slug: "food-safety",
    title: "Food Safety Information",
    updated: "1 December 2026",
    intro:
      "This page describes the intended food safety framework for MakhanaPhool products. Certifications and audit reports will be published once obtained.",
    sections: [
      {
        heading: "Manufacturing",
        body: [
          "Products are intended to be roasted and packed at a facility operating a documented food safety management system based on HACCP principles, with supplier approval, allergen segregation, metal detection and batch traceability.",
        ],
      },
      {
        heading: "Shelf life and storage",
        body: [
          "Expected shelf life is nine months from manufacture, sealed, in ambient conditions. Once opened, consume within four weeks and keep the pouch sealed. Store away from direct sunlight, heat and moisture.",
        ],
      },
      {
        heading: "Traceability and recalls",
        body: [
          "Each pack carries a batch code and best-before date to allow traceability within one step up and down the supply chain. If a safety issue is identified, affected batches are withdrawn and customers notified in line with local requirements.",
        ],
      },
      {
        heading: "Certification status",
        body: [
          "Dietary claims shown with † throughout this site — including gluten-free and plant-based — are pending third-party verification. Facility certifications such as FSSAI, BRCGS or organic status will be listed here with certificate numbers when confirmed.",
        ],
      },
      {
        heading: "Report a concern",
        body: [
          "If you believe a product is unsafe, stop consuming it and email hello@makhanaphool.com with the batch code and photographs. We respond to safety reports within one business day.",
        ],
      },
    ],
  },
  {
    slug: "customs",
    title: "International Customs & Duties",
    updated: "1 December 2026",
    intro:
      "Cross-border food shipments involve duties, taxes and import rules. Here is what to expect, and what we do on our side.",
    sections: [
      {
        heading: "Who pays duties and taxes",
        body: [
          "For UK and EU orders we aim to ship duty-paid (DDP) where the checkout service supports it; in that case any import VAT and duty is included at checkout. For other destinations, orders are shipped duties unpaid (DDU): the carrier will collect applicable duty, tax and handling fees before delivery.",
        ],
      },
      {
        heading: "Customs documentation",
        body: [
          "Each shipment travels with a commercial invoice and packing list stating the product description, quantity, weight, value and country of origin. We do not under-declare values or mark commercial goods as gifts.",
        ],
      },
      {
        heading: "Food import requirements",
        body: [
          "Many markets require an importer of record, prior notification, specific labelling or health documentation for food. We only enable checkout for destinations where we believe requirements can be met, and may cancel an order if a requirement cannot be satisfied — with a full refund.",
        ],
      },
      {
        heading: "Refused or seized parcels",
        body: [
          "If a parcel is refused by customs or the recipient, any return or destruction costs and original shipping are deducted before refunding the balance. We cannot refund duties paid to a government authority.",
        ],
      },
      {
        heading: "Restricted destinations",
        body: [
          "We do not currently ship to destinations subject to trade sanctions or where food import from India is prohibited. This list is reviewed regularly and confirmed at checkout.",
        ],
      },
    ],
  },
];

export function getLegalDoc(slug: string) {
  return legalDocs.find((d) => d.slug === slug);
}
