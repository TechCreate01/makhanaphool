"use client";

import type { ReactNode } from "react";
import { CartProvider, CurrencyProvider, ToastProvider } from "@/lib/store";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <CurrencyProvider>
      <CartProvider>
        <ToastProvider>{children}</ToastProvider>
      </CartProvider>
    </CurrencyProvider>
  );
}
