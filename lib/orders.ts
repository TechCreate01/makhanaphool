import type { CartLine } from "./store";

export type OrderStatus =
  | "awaiting_payment"
  | "paid"
  | "packed"
  | "shipped"
  | "delivered"
  | "cancelled";

export type Order = {
  id: string;
  createdAt: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    region: string;
    postcode: string;
    country: string;
  };
  shipping: { id: string; label: string; price: number; eta: string };
  items: CartLine[];
  subtotal: number;
  discountCode: string | null;
  discountValue: number;
  total: number;
  currency: string;
  status: OrderStatus;
  trackingNumber: string | null;
  notes?: string;
};

export const ORDER_KEY = "mp_orders_v1";
export const ORDERS_EVENT = "mp-orders-change";

export function loadOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ORDER_KEY);
    return raw ? (JSON.parse(raw) as Order[]) : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: Order) {
  const orders = loadOrders();
  const next = [order, ...orders];
  window.localStorage.setItem(ORDER_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(ORDERS_EVENT));
}

export function updateOrder(id: string, patch: Partial<Order>) {
  const next = loadOrders().map((o) => (o.id === id ? { ...o, ...patch } : o));
  window.localStorage.setItem(ORDER_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(ORDERS_EVENT));
}

export function getOrder(id: string) {
  return loadOrders().find((o) => o.id === id);
}

export function nextOrderId() {
  const suffix = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `MP-${new Date().getFullYear()}-${suffix}`;
}

export const orderStatusLabel: Record<OrderStatus, string> = {
  awaiting_payment: "Awaiting payment",
  paid: "Payment received",
  packed: "Packed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};
