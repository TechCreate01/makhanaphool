"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getOrder, orderStatusLabel, type Order } from "@/lib/orders";
import { useCurrency } from "@/lib/store";

const steps = ["Order reserved", "Payment", "Packed", "Shipped", "Delivered"];

export function OrderConfirmation() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") ?? "";
  const [order, setOrder] = useState<Order | null | undefined>(undefined);
  const { format } = useCurrency();

  useEffect(() => {
    setOrder(id ? getOrder(id) ?? null : null);
  }, [id]);

  if (order === undefined) {
    return <div className="shell py-24 text-center text-sm text-forest/45">Loading order…</div>;
  }

  if (order === null) {
    return (
      <div className="shell py-24 text-center md:py-32">
        <p className="eyebrow text-forest/40">Order</p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl">We can&apos;t find that order here.</h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-forest/55">
          Orders are stored in this browser in the preview build. If you placed it elsewhere or cleared
          your browser data, the order will not appear. In production this page reads from the orders
          database using the link emailed to the customer.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn btn-primary">Back to shop</Link>
          <Link href="/contact" className="btn btn-outline">Contact us</Link>
        </div>
      </div>
    );
  }

  const currentStep = order.status === "shipped" ? 3 : order.status === "packed" ? 2 : order.status === "paid" ? 1 : 0;

  return (
    <div className="shell py-12 md:py-20">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div>
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-forest text-cream">
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="mt-6 eyebrow text-forest/45">Reservation received</p>
          <h1 className="mt-3 font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.98] font-bold tracking-tight">
            Thank you, {order.firstName}.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-forest/60">
            Your order <span className="font-semibold text-forest">{order.id}</span> has been recorded
            against this browser. A confirmation would normally be emailed to{" "}
            <span className="font-semibold text-forest">{order.email}</span>.
          </p>

          <div className="mt-6 rounded-xl border border-gold/40 bg-gold/10 p-4 text-[11.5px] leading-relaxed text-forest/70">
            <strong className="font-semibold">No payment has been taken.</strong> Payment processing is
            not connected in this preview. Once a gateway is live, this order will be payable via the
            link sent with the confirmation email, and status will update to{" "}
            {orderStatusLabel.paid.toLowerCase()}.
          </div>

          <ol className="mt-10 grid gap-3 border-y hairline py-6 sm:grid-cols-5">
            {steps.map((step, i) => (
              <li key={step} className="flex items-center gap-2.5 sm:flex-col sm:items-start sm:gap-2">
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[9px] font-bold ${i <= currentStep ? "bg-forest text-cream" : "border hairline text-forest/30"}`}>
                  {i < currentStep ? "✓" : i + 1}
                </span>
                <span className={`text-[10px] font-semibold tracking-[0.08em] uppercase ${i <= currentStep ? "text-forest" : "text-forest/35"}`}>
                  {step}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="eyebrow text-forest/40">Delivering to</h2>
              <address className="mt-2 text-[13px] leading-relaxed text-forest/65 not-italic">
                {order.firstName} {order.lastName}<br />
                {order.address.line1}<br />
                {order.address.line2 && <>{order.address.line2}<br /></>}
                {order.address.city}, {order.address.region} {order.address.postcode}<br />
                {order.address.country}
                {order.phone && <><br />{order.phone}</>}
              </address>
            </div>
            <div>
              <h2 className="eyebrow text-forest/40">Shipping</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-forest/65">
                {order.shipping.label}<br />
                Estimated {order.shipping.eta}<br />
                Tracking number: <span className="text-forest/40">{order.trackingNumber ?? "Assigned at dispatch"}</span>
              </p>
            </div>
          </div>

          {order.notes && (
            <div className="mt-6">
              <h2 className="eyebrow text-forest/40">Your note</h2>
              <p className="mt-2 text-[13px] italic text-forest/60">“{order.notes}”</p>
            </div>
          )}
        </div>

        <aside>
          <div className="rounded-2xl border hairline bg-paper p-6">
            <h2 className="font-display text-lg font-bold tracking-tight">Order details</h2>
            <p className="mt-1 text-[10px] tracking-[0.1em] text-forest/35 uppercase">
              Placed {new Date(order.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
            </p>

            <ul className="mt-4 divide-y hairline border-y hairline">
              {order.items.map((item) => (
                <li key={item.key} className="flex justify-between gap-3 py-3 text-[12px]">
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="mt-0.5 text-[10px] text-forest/45">{item.size} · × {item.qty}</p>
                  </div>
                  <span className="font-semibold">{format(item.unitPrice * item.qty)}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-2 text-[12.5px]">
              <div className="flex justify-between">
                <dt className="text-forest/55">Subtotal</dt>
                <dd className="font-semibold">{format(order.subtotal)}</dd>
              </div>
              {order.discountValue > 0 && (
                <div className="flex justify-between text-olive">
                  <dt>Discount ({order.discountCode})</dt>
                  <dd>−{format(order.discountValue)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-forest/55">Shipping</dt>
                <dd className="font-semibold">{order.shipping.price === 0 ? "Free" : format(order.shipping.price)}</dd>
              </div>
              <div className="flex justify-between border-t hairline pt-3">
                <dt className="font-display text-base font-bold">Total</dt>
                <dd className="font-display text-lg font-bold">{format(order.total)}</dd>
              </div>
            </dl>

            <p className="mt-3 rounded-lg bg-cream px-3 py-2 text-[10px] font-semibold tracking-[0.1em] text-forest/50 uppercase">
              Status: {orderStatusLabel[order.status]}
            </p>

            <div className="mt-5 flex flex-col gap-2">
              <Link href="/account" className="btn btn-primary w-full">View in account</Link>
              <Link href="/shop" className="btn btn-outline w-full">Keep shopping</Link>
            </div>
          </div>

          <div className="mt-4 text-[11px] leading-relaxed text-forest/45">
            Need to change something? Email{" "}
            <span className="font-semibold text-forest/70">hello@makhanaphool.com</span> within 12 hours
            with your order number.
          </div>
        </aside>
      </div>
    </div>
  );
}
