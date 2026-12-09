import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderConfirmation } from "@/components/order-confirmation";

export const metadata: Metadata = {
  title: "Order Confirmation",
  robots: { index: false, follow: false },
};

export default function OrderPage() {
  return (
    <Suspense fallback={<div className="shell py-24 text-center text-sm text-forest/45">Loading order…</div>}>
      <OrderConfirmation />
    </Suspense>
  );
}
