export type Discount = {
  code: string;
  type: "percent" | "fixed" | "shipping";
  value: number;
  minimum: number;
  label: string;
};

export const discounts: Discount[] = [
  { code: "WELCOME10", type: "percent", value: 10, minimum: 0, label: "10% welcome discount" },
  { code: "MAKHANA15", type: "percent", value: 15, minimum: 40, label: "15% off orders over $40" },
  { code: "FIRSTCRUNCH", type: "fixed", value: 5, minimum: 20, label: "$5 off your first order" },
  { code: "FREESHIP", type: "shipping", value: 0, minimum: 25, label: "Free standard shipping" },
];

export function findDiscount(code: string) {
  return discounts.find((d) => d.code === code.trim().toUpperCase());
}

export function discountAmount(discount: Discount | null, subtotal: number) {
  if (!discount || subtotal < discount.minimum) return 0;
  if (discount.type === "percent") return Math.round(subtotal * discount.value) / 100;
  if (discount.type === "fixed") return Math.min(discount.value, subtotal);
  return 0;
}
