import type { Metadata } from "next";
import { CartPage } from "@/components/cart-page";

export const metadata: Metadata = {
  title: "Your Basket",
  description: "Review your MakhanaPhool basket, apply a discount code and estimate shipping before checkout.",
  robots: { index: false, follow: true },
};

export default function Cart() {
  return <CartPage />;
}
