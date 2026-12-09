"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useCart, useCurrency } from "@/lib/store";
import { countries, shippingCost } from "@/lib/shipping";
import { nextOrderId, saveOrder, type Order } from "@/lib/orders";
import Image from "next/image";
import { asset } from "@/lib/site";
import { getProduct } from "@/lib/products";
import { Pouch } from "./pouch";

type Fields = Record<string, string>;

const fieldList: { name: keyof Fields; label: string; placeholder?: string; span?: boolean; type?: string; autoComplete?: string }[] = [
  { name: "firstName", label: "First name", autoComplete: "given-name" },
  { name: "lastName", label: "Last name", autoComplete: "family-name" },
  { name: "email", label: "Email address", type: "email", span: true, autoComplete: "email" },
  { name: "phone", label: "Phone (for delivery updates)", type: "tel", span: true, autoComplete: "tel" },
  { name: "line1", label: "Address line 1", span: true, autoComplete: "address-line1" },
  { name: "line2", label: "Address line 2 (optional)", span: true, autoComplete: "address-line2" },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "region", label: "State / region / county", autoComplete: "address-level1" },
  { name: "postcode", label: "Postcode / ZIP", autoComplete: "postal-code" },
];

export function Checkout() {
  const cart = useCart();
  const { format, code } = useCurrency();
  const router = useRouter();

  const [values, setValues] = useState<Fields>({ country: "US", method: "standard" });
  const [errors, setErrors] = useState<Fields>({});
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const country = values.country;

  const method = useMemo(
    () => shippingCost(country, values.method || "standard", cart.subtotal),
    [country, values.method, cart.subtotal],
  );
  const isFreeShip = cart.discount?.type === "shipping";
  const shipping = isFreeShip ? 0 : method.price;
  const total = Math.max(0, cart.subtotal - cart.discountValue + shipping);

  function set(name: string, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors: Fields = {};
    ["firstName", "lastName", "email", "line1", "city", "postcode", "country"].forEach((key) => {
      if (!values[key]?.trim()) nextErrors[key] = "Required";
    });
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) nextErrors.email = "Enter a valid email";
    if (!agreed) nextErrors.agreed = "Please accept the terms to continue.";
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const first = document.querySelector<HTMLElement>("[data-error='true']");
      first?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setSubmitting(true);
    const order: Order = {
      id: nextOrderId(),
      createdAt: new Date().toISOString(),
      email: values.email.trim(),
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      phone: values.phone?.trim() ?? "",
      address: {
        line1: values.line1.trim(),
        line2: values.line2?.trim() ?? "",
        city: values.city.trim(),
        region: values.region?.trim() ?? "",
        postcode: values.postcode.trim(),
        country,
      },
      shipping: { id: method.id, label: method.label, price: shipping, eta: method.eta },
      items: cart.lines,
      subtotal: cart.subtotal,
      discountCode: cart.discount?.code ?? null,
      discountValue: cart.discountValue,
      total,
      currency: code,
      status: "awaiting_payment",
      trackingNumber: null,
      notes: values.notes?.trim() || undefined,
    };

    saveOrder(order);
    cart.clear();
    router.push(`/order?id=${order.id}`);
  }

  if (cart.count === 0) {
    return (
      <div className="shell py-24 text-center md:py-32">
        <p className="eyebrow text-forest/40">Checkout</p>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight">Your basket is empty.</h1>
        <p className="mt-3 text-sm text-forest/55">Add something crunchy before checking out.</p>
        <Link href="/shop" className="btn btn-primary mt-8">Shop all flavours</Link>
      </div>
    );
  }

  return (
    <div className="shell py-10 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow text-forest/45">Checkout</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">Almost snack time.</h1>
        </div>
        <Link href="/cart" className="text-[10px] font-bold tracking-[0.14em] text-forest/45 uppercase underline underline-offset-4 hover:text-forest">
          Edit basket
        </Link>
      </div>

      <div className="mt-8 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-[11.5px] leading-relaxed text-forest/70">
        <strong className="font-semibold">Preview checkout.</strong> No payment gateway is connected yet.
        Placing this order records a reservation for your delivery address — you will not be charged, and
        no card details are collected. Connect Stripe or PayPal to take live payments.
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
        <form onSubmit={submit} noValidate>
          <section>
            <h2 className="flex items-baseline gap-2 font-display text-xl font-bold tracking-tight">
              <span className="text-[11px] font-semibold text-forest/30">01</span> Contact
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {fieldList.slice(0, 4).map((f) => (
                <Input key={f.name} field={f} value={values[f.name] ?? ""} error={errors[f.name]} onChange={set} />
              ))}
            </div>
            <p className="mt-2 text-[10px] text-forest/35">You can check out as a guest. Create an account later with this email.</p>
          </section>

          <section className="mt-10">
            <h2 className="flex items-baseline gap-2 font-display text-xl font-bold tracking-tight">
              <span className="text-[11px] font-semibold text-forest/30">02</span> Delivery address
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.12em] text-forest/45 uppercase">Country</span>
                <select
                  value={country}
                  onChange={(e) => {
                    set("country", e.target.value);
                    set("method", "standard");
                  }}
                  className="w-full rounded-xl border hairline bg-paper px-4 py-3 text-sm outline-none focus:border-forest/60"
                >
                  {countries.map((c) => (
                    <option key={c.code} value={c.code}>{c.name}</option>
                  ))}
                </select>
              </label>
              {fieldList.slice(4).map((f) => (
                <Input key={f.name} field={f} value={values[f.name] ?? ""} error={errors[f.name]} onChange={set} />
              ))}
            </div>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.12em] text-forest/45 uppercase">Delivery notes (optional)</span>
              <textarea
                value={values.notes ?? ""}
                onChange={(e) => set("notes", e.target.value)}
                rows={2}
                placeholder="Gift note, concierge instructions…"
                className="w-full rounded-xl border hairline bg-paper px-4 py-3 text-sm outline-none placeholder:text-forest/30 focus:border-forest/60"
              />
            </label>
          </section>

          <section className="mt-10">
            <h2 className="flex items-baseline gap-2 font-display text-xl font-bold tracking-tight">
              <span className="text-[11px] font-semibold text-forest/30">03</span> Shipping method
            </h2>
            <div className="mt-4 space-y-2">
              {[shippingCost(country, "standard", cart.subtotal), shippingCost(country, "express", cart.subtotal)].map((m) => (
                <label
                  key={m.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                    values.method === m.id ? "border-forest bg-forest/[0.03]" : "hairline hover:border-forest/35"
                  }`}
                >
                  <input
                    type="radio"
                    name="method"
                    value={m.id}
                    checked={values.method === m.id}
                    onChange={() => set("method", m.id)}
                    className="accent-[#14342a]"
                  />
                  <span className="flex-1">
                    <span className="block text-sm font-semibold">{m.label} — {m.detail}</span>
                    <span className="mt-0.5 block text-[11px] text-forest/45">{m.eta} · tracked</span>
                  </span>
                  <span className="text-sm font-semibold">{isFreeShip || m.price === 0 ? "Free" : format(m.price)}</span>
                </label>
              ))}
            </div>
            <p className="mt-2 text-[10px] leading-relaxed text-forest/35">
              Delivery windows are estimates. Import duties may apply outside the UK/EU and are payable on delivery.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="flex items-baseline gap-2 font-display text-xl font-bold tracking-tight">
              <span className="text-[11px] font-semibold text-forest/30">04</span> Payment
            </h2>
            <div className="mt-4 rounded-xl border hairline bg-paper p-5">
              <p className="text-[13px] leading-relaxed text-forest/65">
                Card, PayPal and wallet payments will be offered here through a licensed payment provider.
                No payment fields are shown in this preview because no gateway is connected.
              </p>
              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                {["Card · Stripe", "PayPal", "Apple Pay"].map((p) => (
                  <div key={p} className="flex items-center justify-between rounded-lg border border-dashed hairline px-3 py-2.5 text-[11px] text-forest/40">
                    {p}
                    <span className="text-[8px] font-bold tracking-[0.1em] uppercase">Not connected</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <label className="mt-8 flex cursor-pointer items-start gap-3 text-[11.5px] leading-relaxed text-forest/60" data-error={!!errors.agreed}>
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                setErrors((prev) => ({ ...prev, agreed: "" }));
              }}
              className="mt-0.5 h-4 w-4 accent-[#14342a]"
            />
            <span>
              I agree to the{" "}
              <Link href="/legal/terms" className="underline underline-offset-2">terms and conditions</Link>,{" "}
              <Link href="/legal/privacy" className="underline underline-offset-2">privacy policy</Link> and{" "}
              <Link href="/legal/returns" className="underline underline-offset-2">returns policy</Link>.
            </span>
          </label>
          {errors.agreed && <p className="mt-1 pl-7 text-[11px] text-[#9a3f2a]">{errors.agreed}</p>}

          <button type="submit" disabled={submitting} className="btn btn-primary mt-6 w-full">
            {submitting ? "Placing reservation…" : `Place reservation · ${format(total)}`}
          </button>
          {Object.keys(errors).length > 0 && (
            <p className="mt-3 text-center text-[11px] text-[#9a3f2a]">Please complete the highlighted fields.</p>
          )}
        </form>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl border hairline bg-paper p-6">
            <h2 className="font-display text-lg font-bold tracking-tight">Order summary</h2>
            <ul className="mt-4 divide-y hairline">
              {cart.lines.map((l) => (
                <li key={l.key} className="flex items-center gap-3 py-3">
                  <div className="relative grid h-16 w-12 shrink-0 place-items-center overflow-hidden rounded-md" style={{ background: l.color?.tint ?? "#ece3d4" }}>
                    {(() => {
                      const img = getProduct(l.slug)?.image;
                      return img ? (
                        <Image src={asset(img)} alt={l.name} fill sizes="48px" className="object-contain p-1" />
                      ) : (
                        <Pouch
                          name={l.name}
                          color={{ base: l.color?.base ?? "#d9cbb4", deep: l.color?.deep ?? "#8a7a5c", tint: "#fbf8f1", ink: "#23251f" }}
                          weight=""
                          className="h-14 w-auto translate-y-1"
                        />
                      );
                    })()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] font-semibold">{l.name}</p>
                    <p className="text-[10px] text-forest/45">{l.size} · × {l.qty}</p>
                  </div>
                  <span className="text-[12px] font-semibold">{format(l.unitPrice * l.qty)}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-3 space-y-2 border-t hairline pt-4 text-[12.5px]">
              <div className="flex justify-between">
                <dt className="text-forest/55">Subtotal</dt>
                <dd className="font-semibold">{format(cart.subtotal)}</dd>
              </div>
              {cart.discountValue > 0 && (
                <div className="flex justify-between text-olive">
                  <dt>Discount ({cart.discount?.code})</dt>
                  <dd>−{format(cart.discountValue)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-forest/55">Shipping · {method.label}</dt>
                <dd className="font-semibold">{shipping === 0 ? "Free" : format(shipping)}</dd>
              </div>
              <div className="flex justify-between border-t hairline pt-3">
                <dt className="font-display text-base font-bold">Total</dt>
                <dd className="font-display text-lg font-bold">{format(total)}</dd>
              </div>
            </dl>
            <p className="mt-2 text-[10px] leading-relaxed text-forest/35">
              Charged in USD at settlement. Displayed in {code} using indicative exchange rates.
            </p>

            <div className="mt-5 space-y-2 border-t hairline pt-4 text-[10.5px] leading-relaxed text-forest/45">
              <p>· Dispatch within 1–2 business days</p>
              <p>· Freshness guarantee — 30 days</p>
              <p>· Questions? hello@makho.com</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Input({
  field,
  value,
  error,
  onChange,
}: {
  field: (typeof fieldList)[number];
  value: string;
  error?: string;
  onChange: (name: string, value: string) => void;
}) {
  return (
    <label className={field.span ? "sm:col-span-2" : ""} data-error={!!error}>
      <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.12em] text-forest/45 uppercase">{field.label}</span>
      <input
        type={field.type ?? "text"}
        value={value}
        onChange={(e) => onChange(field.name, e.target.value)}
        autoComplete={field.autoComplete}
        placeholder={field.placeholder}
        aria-invalid={!!error}
        className={`w-full rounded-xl border bg-paper px-4 py-3 text-sm outline-none transition focus:border-forest/60 ${
          error ? "border-[#b4543c]" : "hairline"
        }`}
      />
      {error && <span className="mt-1 block text-[10px] text-[#9a3f2a]">{error}</span>}
    </label>
  );
}
