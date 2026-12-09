"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { currencyRates, type CurrencyCode } from "./products";
import { discountAmount, findDiscount, type Discount } from "./discounts";

/* ---------------------------------- Currency --------------------------------- */

type CurrencyContextValue = {
  code: CurrencyCode;
  setCode: (code: CurrencyCode) => void;
  rate: number;
  format: (usd: number) => string;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [code, setCodeState] = useState<CurrencyCode>("USD");

  useEffect(() => {
    const stored = window.localStorage.getItem("mp_currency") as CurrencyCode | null;
    if (stored && currencyRates.some((c) => c.code === stored)) {
      setCodeState(stored);
      return;
    }
    // First visit: guess from the browser's region, no network call.
    try {
      const region = new Intl.Locale(navigator.language).maximize().region ?? "";
      const match: Record<string, CurrencyCode> = {
        US: "USD", GB: "GBP", CA: "CAD", AU: "AUD", AE: "AED", IN: "INR",
        DE: "EUR", FR: "EUR", IE: "EUR", NL: "EUR", ES: "EUR", IT: "EUR", BE: "EUR", AT: "EUR",
      };
      if (match[region]) setCodeState(match[region]);
    } catch {
      /* keep USD */
    }
  }, []);

  const setCode = useCallback((next: CurrencyCode) => {
    setCodeState(next);
    window.localStorage.setItem("mp_currency", next);
  }, []);

  const currency = currencyRates.find((c) => c.code === code) ?? currencyRates[0];

  const format = useCallback(
    (usd: number) => {
      const value = usd * currency.rate;
      const formatted = new Intl.NumberFormat("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value);
      return `${currency.symbol}${formatted}`;
    },
    [currency],
  );

  const value = useMemo(
    () => ({ code, setCode, rate: currency.rate, format }),
    [code, setCode, currency.rate, format],
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used inside CurrencyProvider");
  return ctx;
}

/* ------------------------------------ Cart ---------------------------------- */

export type CartLine = {
  key: string;
  slug: string;
  name: string;
  size: string;
  unitPrice: number;
  qty: number;
  kind: "single" | "bundle" | "custom";
  meta?: string;
  contents?: string[];
  color?: { base: string; deep: string; tint?: string };
};

type CartContextValue = {
  lines: CartLine[];
  addItem: (item: Omit<CartLine, "key" | "qty"> & { qty?: number; key?: string }) => void;
  removeItem: (key: string) => void;
  updateQty: (key: string, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  discount: Discount | null;
  discountValue: number;
  applyDiscount: (code: string) => { ok: boolean; message: string };
  removeDiscount: () => void;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const CART_KEY = "mp_cart_v2";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [discountCode, setDiscountCode] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CART_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { lines?: CartLine[]; discountCode?: string | null };
        if (Array.isArray(parsed.lines)) setLines(parsed.lines);
        if (parsed.discountCode) setDiscountCode(parsed.discountCode);
      }
    } catch {
      /* corrupted storage - start clean */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(CART_KEY, JSON.stringify({ lines, discountCode }));
  }, [lines, discountCode, hydrated]);

  const addItem = useCallback<CartContextValue["addItem"]>((item) => {
    const qty = item.qty ?? 1;
    const key = item.key ?? `${item.slug}::${item.size}`;
    setLines((prev) => {
      const existing = prev.find((l) => l.key === key);
      if (existing) {
        return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l));
      }
      return [...prev, { ...item, key, qty }];
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key));
  }, []);

  const updateQty = useCallback((key: string, qty: number) => {
    if (qty < 1) {
      setLines((prev) => prev.filter((l) => l.key !== key));
      return;
    }
    setLines((prev) => prev.map((l) => (l.key === key ? { ...l, qty } : l)));
  }, []);

  const clear = useCallback(() => {
    setLines([]);
    setDiscountCode(null);
  }, []);

  const subtotal = useMemo(
    () => Math.round(lines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0) * 100) / 100,
    [lines],
  );
  const count = useMemo(() => lines.reduce((sum, l) => sum + l.qty, 0), [lines]);
  const discount = useMemo(() => (discountCode ? findDiscount(discountCode) ?? null : null), [discountCode]);
  const discountValue = discountAmount(discount, subtotal);

  const applyDiscount = useCallback(
    (code: string) => {
      const found = findDiscount(code);
      if (!found) return { ok: false, message: "That code isn't recognised." };
      if (subtotal < found.minimum)
        return { ok: false, message: `Spend ${found.minimum.toFixed(2)} USD or more to use this code.` };
      setDiscountCode(found.code);
      return { ok: true, message: `${found.label} applied.` };
    },
    [subtotal],
  );

  const value: CartContextValue = {
    lines,
    addItem,
    removeItem,
    updateQty,
    clear,
    count,
    subtotal,
    discount: discount && subtotal >= discount.minimum ? discount : null,
    discountValue,
    applyDiscount,
    removeDiscount: () => setDiscountCode(null),
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

/* ----------------------------------- Toasts --------------------------------- */

type Toast = { id: number; message: string; tone: "default" | "error" };
type ToastContextValue = { notify: (message: string, tone?: Toast["tone"]) => void };
const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const notify = useCallback((message: string, tone: Toast["tone"] = "default") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, tone }]);
    window.setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3200);
  }, []);

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div className="pointer-events-none fixed bottom-6 left-1/2 z-[100] flex -translate-x-1/2 flex-col items-center gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={`animate-rise rounded-full px-5 py-3 text-xs font-semibold tracking-wide shadow-lg ${
              t.tone === "error" ? "bg-[#7a2f22] text-cream" : "bg-forest text-cream"
            }`}
          >
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
