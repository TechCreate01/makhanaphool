export type StockRecord = { sku: string; stock: number; reorderAt: number };

/**
 * Placeholder stock levels for the preview admin. Replace with inventory
 * synchronised from the commerce backend (Shopify or equivalent).
 */
export const defaultInventory: Record<string, StockRecord> = {
  "himalayan-pink-salt": { sku: "MP-PS-80", stock: 412, reorderAt: 80 },
  "peri-peri": { sku: "MP-PP-80", stock: 268, reorderAt: 80 },
  "cream-and-onion": { sku: "MP-CO-80", stock: 96, reorderAt: 80 },
  "himalayan-chilli-lime": { sku: "MP-CL-80", stock: 18, reorderAt: 60 },
  "smoky-bbq": { sku: "MP-BB-80", stock: 143, reorderAt: 60 },
  "cheddar-cheese": { sku: "MP-CH-80", stock: 74, reorderAt: 80 },
  "tandoori-masala": { sku: "MP-TM-80", stock: 12, reorderAt: 60 },
  "sour-cream-and-herbs": { sku: "MP-SC-80", stock: 57, reorderAt: 60 },
  "dark-chocolate": { sku: "MP-DC-80", stock: 29, reorderAt: 50 },
  "caramel-crunch": { sku: "MP-CA-80", stock: 34, reorderAt: 50 },
  "starter-pack": { sku: "MP-BX-04", stock: 63, reorderAt: 30 },
  "flavour-discovery-box": { sku: "MP-BX-06", stock: 21, reorderAt: 25 },
  "family-snack-box": { sku: "MP-BX-FAM", stock: 9, reorderAt: 20 },
  "ultimate-makhana-collection": { sku: "MP-BX-ULT", stock: 6, reorderAt: 15 },
};
