export type Country = {
  code: string;
  name: string;
  zone: "us" | "uk" | "eu" | "ca" | "ae" | "au" | "intl";
  currency: string;
};

/**
 * Shipping is offered in these markets on an indicative basis only.
 * Import eligibility, labelling and duty treatment must be confirmed
 * per destination before launch — see the shipping policy.
 */
export const countries: Country[] = [
  { code: "US", name: "United States", zone: "us", currency: "USD" },
  { code: "GB", name: "United Kingdom", zone: "uk", currency: "GBP" },
  { code: "CA", name: "Canada", zone: "ca", currency: "CAD" },
  { code: "AE", name: "United Arab Emirates", zone: "ae", currency: "AED" },
  { code: "AU", name: "Australia", zone: "au", currency: "AUD" },
  { code: "DE", name: "Germany", zone: "eu", currency: "EUR" },
  { code: "FR", name: "France", zone: "eu", currency: "EUR" },
  { code: "IE", name: "Ireland", zone: "eu", currency: "EUR" },
  { code: "NL", name: "Netherlands", zone: "eu", currency: "EUR" },
  { code: "ES", name: "Spain", zone: "eu", currency: "EUR" },
  { code: "IT", name: "Italy", zone: "eu", currency: "EUR" },
  { code: "BE", name: "Belgium", zone: "eu", currency: "EUR" },
  { code: "AT", name: "Austria", zone: "eu", currency: "EUR" },
  { code: "SE", name: "Sweden", zone: "eu", currency: "EUR" },
  { code: "SG", name: "Singapore", zone: "intl", currency: "USD" },
  { code: "NZ", name: "New Zealand", zone: "au", currency: "AUD" },
  { code: "CH", name: "Switzerland", zone: "intl", currency: "EUR" },
  { code: "JP", name: "Japan", zone: "intl", currency: "USD" },
];

export type ShippingMethod = {
  id: string;
  label: string;
  detail: string;
  price: number;
  eta: string;
};

const zoneMethods: Record<Country["zone"], ShippingMethod[]> = {
  us: [
    { id: "standard", label: "Standard", detail: "Tracked ground", price: 5.95, eta: "2–4 business days" },
    { id: "express", label: "Express", detail: "Priority courier", price: 14.95, eta: "1–2 business days" },
  ],
  uk: [
    { id: "standard", label: "Standard", detail: "Tracked 48", price: 6.95, eta: "3–5 business days" },
    { id: "express", label: "Express", detail: "Next-day tracked", price: 16.95, eta: "1–2 business days" },
  ],
  ca: [
    { id: "standard", label: "Standard", detail: "Tracked parcel", price: 7.95, eta: "4–6 business days" },
    { id: "express", label: "Express", detail: "Priority courier", price: 17.95, eta: "2–3 business days" },
  ],
  eu: [
    { id: "standard", label: "Standard", detail: "Tracked DDP", price: 7.95, eta: "3–6 business days" },
    { id: "express", label: "Express", detail: "Priority DDP", price: 18.95, eta: "2–3 business days" },
  ],
  ae: [
    { id: "standard", label: "Standard", detail: "Tracked courier", price: 8.95, eta: "4–7 business days" },
    { id: "express", label: "Express", detail: "Priority courier", price: 19.95, eta: "2–3 business days" },
  ],
  au: [
    { id: "standard", label: "Standard", detail: "Tracked airmail", price: 9.95, eta: "5–8 business days" },
    { id: "express", label: "Express", detail: "Priority air", price: 21.95, eta: "3–4 business days" },
  ],
  intl: [
    { id: "standard", label: "International", detail: "Tracked, duties unpaid", price: 12.95, eta: "7–14 business days" },
    { id: "express", label: "International Express", detail: "Priority, duties unpaid", price: 29.95, eta: "4–7 business days" },
  ],
};

export const FREE_SHIPPING_THRESHOLD = 65;

export function getCountry(code: string) {
  return countries.find((c) => c.code === code) ?? countries[0];
}

export function getShippingMethods(code: string): ShippingMethod[] {
  return zoneMethods[getCountry(code).zone];
}

export function shippingCost(code: string, methodId: string, subtotal: number) {
  const method = getShippingMethods(code).find((m) => m.id === methodId) ?? getShippingMethods(code)[0];
  if (method.id === "standard" && subtotal >= FREE_SHIPPING_THRESHOLD) return { ...method, price: 0 };
  return method;
}
