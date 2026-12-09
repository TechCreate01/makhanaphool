"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { allProducts, products } from "@/lib/products";
import { discounts } from "@/lib/discounts";
import { defaultInventory, type StockRecord } from "@/lib/inventory";
import {
  loadOrders,
  orderStatusLabel,
  ORDERS_EVENT,
  updateOrder,
  type Order,
  type OrderStatus,
} from "@/lib/orders";
import { useCurrency, useToast } from "@/lib/store";

const tabs = ["Overview", "Orders", "Products", "Discounts", "Customers", "Reviews"] as const;
const statuses: OrderStatus[] = ["awaiting_payment", "paid", "packed", "shipped", "delivered", "cancelled"];
const STOCK_KEY = "mp_inventory_v1";
const PASSCODE = "makhana2026";

export function Admin() {
  const [unlocked, setUnlocked] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState<(typeof tabs)[number]>("Overview");
  const [orders, setOrders] = useState<Order[]>([]);
  const [stock, setStock] = useState<Record<string, StockRecord>>(defaultInventory);
  const [subscribers, setSubscribers] = useState<string[]>([]);
  const [hiddenReviews, setHiddenReviews] = useState<string[]>([]);
  const { format } = useCurrency();
  const { notify } = useToast();

  useEffect(() => {
    if (window.sessionStorage.getItem("mp_admin") === "1") setUnlocked(true);
    setOrders(loadOrders());
    try {
      const savedStock = window.localStorage.getItem(STOCK_KEY);
      if (savedStock) setStock({ ...defaultInventory, ...(JSON.parse(savedStock) as Record<string, StockRecord>) });
      setSubscribers(JSON.parse(window.localStorage.getItem("mp_subscribers_v1") ?? "[]") as string[]);
      setHiddenReviews(JSON.parse(window.localStorage.getItem("mp_hidden_reviews_v1") ?? "[]") as string[]);
    } catch {
      /* ignore */
    }
    const onChange = () => setOrders(loadOrders());
    window.addEventListener(ORDERS_EVENT, onChange);
    return () => window.removeEventListener(ORDERS_EVENT, onChange);
  }, []);

  const stats = useMemo(() => {
    const paid = orders.filter((o) => o.status !== "cancelled");
    const revenue = paid.reduce((s, o) => s + o.total, 0);
    const aov = paid.length ? revenue / paid.length : 0;
    const lowStock = Object.entries(stock).filter(([, v]) => v.stock <= v.reorderAt);
    const customers = new Set(orders.map((o) => o.email)).size;
    return { revenue, orders: paid.length, aov, lowStock, customers };
  }, [orders, stock]);

  function unlock(e: React.FormEvent) {
    e.preventDefault();
    if (passcode.trim() === PASSCODE) {
      setUnlocked(true);
      window.sessionStorage.setItem("mp_admin", "1");
    } else {
      setError("Incorrect passcode.");
    }
  }

  function setStockValue(slug: string, value: number) {
    const next = { ...stock, [slug]: { ...stock[slug], stock: Math.max(0, value) } };
    setStock(next);
    window.localStorage.setItem(STOCK_KEY, JSON.stringify(next));
  }

  function exportCsv() {
    if (orders.length === 0) {
      notify("No orders to export yet.", "error");
      return;
    }
    const header = ["Order", "Date", "Customer", "Email", "Country", "Status", "Subtotal", "Shipping", "Discount", "Total", "Currency"];
    const rows = orders.map((o) => [
      o.id,
      new Date(o.createdAt).toISOString(),
      `${o.firstName} ${o.lastName}`,
      o.email,
      o.address.country,
      o.status,
      o.subtotal.toFixed(2),
      o.shipping.price.toFixed(2),
      o.discountValue.toFixed(2),
      o.total.toFixed(2),
      o.currency,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `makhanaphool-sales-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify("Sales report downloaded");
  }

  if (!unlocked) {
    return (
      <div className="shell flex min-h-[70vh] items-center justify-center py-16">
        <form onSubmit={unlock} className="w-full max-w-sm rounded-2xl border hairline bg-paper p-7">
          <p className="eyebrow text-forest/40">Restricted</p>
          <h1 className="mt-3 font-display text-2xl font-bold tracking-tight">Admin dashboard</h1>
          <p className="mt-2 text-[12px] leading-relaxed text-forest/50">
            Enter the preview passcode to manage orders, stock and customers.
          </p>
          <label className="mt-5 block">
            <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.12em] text-forest/45 uppercase">Passcode</span>
            <input
              type="password"
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value);
                setError("");
              }}
              autoComplete="current-password"
              className="w-full rounded-xl border hairline bg-cream/40 px-4 py-3 text-sm outline-none focus:border-forest/60"
            />
          </label>
          {error && <p className="mt-2 text-[11px] text-[#9a3f2a]">{error}</p>}
          <button type="submit" className="btn btn-primary mt-4 w-full">Unlock</button>
          <p className="mt-4 text-[10px] leading-relaxed text-forest/35">
            Preview passcode: <span className="font-semibold text-forest/55">{PASSCODE}</span>. This is a
            client-side gate for demonstration only — protect the real dashboard with server-side auth
            and role-based access control.
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="shell py-10 md:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b hairline pb-5">
        <div>
          <p className="eyebrow text-forest/40">Admin</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">Dashboard</h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/" className="text-[10px] font-bold tracking-[0.14em] text-forest/45 uppercase hover:text-forest">View store</Link>
          <button onClick={exportCsv} className="btn btn-primary px-5 py-2.5 text-[10px]">Download sales CSV</button>
          <button
            onClick={() => {
              window.sessionStorage.removeItem("mp_admin");
              setUnlocked(false);
            }}
            className="text-[10px] font-bold tracking-[0.14em] text-forest/40 uppercase hover:text-forest"
          >
            Lock
          </button>
        </div>
      </div>

      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            aria-pressed={tab === t}
            className={`shrink-0 rounded-full border px-4 py-2 text-[10.5px] font-bold tracking-[0.08em] uppercase transition ${
              tab === t ? "border-forest bg-forest text-cream" : "hairline text-forest/50 hover:border-forest/30"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === "Overview" && (
          <div className="space-y-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Revenue", format(stats.revenue), "Reservations in this browser"],
                ["Orders", String(stats.orders), "All statuses except cancelled"],
                ["Avg. order value", format(stats.aov), "Across recorded orders"],
                ["Low stock SKUs", String(stats.lowStock.length), "At or below reorder point"],
              ].map(([label, value, note]) => (
                <div key={label} className="rounded-2xl border hairline bg-paper p-5">
                  <p className="text-[10px] font-semibold tracking-[0.14em] text-forest/40 uppercase">{label}</p>
                  <p className="mt-2 font-display text-2xl font-bold">{value}</p>
                  <p className="mt-1 text-[10px] text-forest/35">{note}</p>
                </div>
              ))}
            </div>

            {stats.lowStock.length > 0 && (
              <div className="rounded-2xl border border-[#c98a6a]/40 bg-[#f6e8df] p-5">
                <p className="text-[11px] font-bold tracking-[0.1em] text-[#7a3f27] uppercase">Low stock notification</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {stats.lowStock.map(([slug, rec]) => (
                    <li key={slug} className="rounded-full bg-white/60 px-3 py-1.5 text-[11px] text-[#6b3a24]">
                      {allProducts.find((p) => p.slug === slug)?.name ?? slug} · {rec.stock} left
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
              <div className="rounded-2xl border hairline bg-paper p-6">
                <h2 className="font-display text-lg font-bold tracking-tight">Recent orders</h2>
                {orders.length === 0 ? (
                  <p className="mt-4 text-[12px] leading-relaxed text-forest/45">
                    No orders recorded in this browser yet. Place a reservation through checkout to see
                    metrics populate. In production this dashboard reads live order data.
                  </p>
                ) : (
                  <ul className="mt-4 divide-y hairline">
                    {orders.slice(0, 5).map((o) => (
                      <li key={o.id} className="flex items-center justify-between gap-3 py-3 text-[12px]">
                        <span className="font-semibold">{o.id}</span>
                        <span className="text-forest/45">{o.firstName} {o.lastName}</span>
                        <span className="rounded-full bg-cream px-2 py-0.5 text-[9px] uppercase tracking-wide text-forest/50">
                          {orderStatusLabel[o.status]}
                        </span>
                        <span className="font-semibold">{format(o.total)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="rounded-2xl border hairline bg-paper p-6">
                <h2 className="font-display text-lg font-bold tracking-tight">Top flavours</h2>
                <ul className="mt-4 space-y-3">
                  {products.slice(0, 5).map((p) => (
                    <li key={p.slug}>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-forest/65">{p.flavour}</span>
                        <span className="text-forest/35">{p.reviewCount}</span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-forest/10">
                        <div className="h-full rounded-full bg-olive" style={{ width: `${(p.reviewCount / 500) * 100}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[9px] leading-relaxed text-forest/30">Bars use sample review volumes, not sales.</p>
              </div>
            </div>
          </div>
        )}

        {tab === "Orders" && (
          <div>
            {orders.length === 0 ? (
              <div className="rounded-2xl border hairline bg-paper p-8 text-center text-sm text-forest/50">
                No orders yet. Orders placed via checkout in this browser appear here.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border hairline bg-paper">
                <table className="w-full min-w-[54rem] text-left text-[12px]">
                  <thead className="border-b hairline bg-cream/60 text-[9px] font-bold tracking-[0.12em] text-forest/45 uppercase">
                    <tr>
                      {["Order", "Date", "Customer", "Country", "Total", "Status", "Tracking"].map((h) => (
                        <th key={h} className="px-4 py-3 font-bold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.id} className="border-b hairline last:border-0">
                        <td className="px-4 py-3"><Link href={`/order?id=${o.id}`} className="font-semibold underline-offset-2 hover:underline">{o.id}</Link></td>
                        <td className="px-4 py-3 text-forest/50">{new Date(o.createdAt).toLocaleDateString("en-GB")}</td>
                        <td className="px-4 py-3">{o.firstName} {o.lastName}<br /><span className="text-[10px] text-forest/40">{o.email}</span></td>
                        <td className="px-4 py-3 text-forest/60">{o.address.country}</td>
                        <td className="px-4 py-3 font-semibold">{format(o.total)}</td>
                        <td className="px-4 py-3">
                          <select
                            value={o.status}
                            onChange={(e) => updateOrder(o.id, { status: e.target.value as OrderStatus })}
                            className="rounded-full border hairline bg-cream/50 px-2.5 py-1.5 text-[10px] outline-none"
                            aria-label={`Status for ${o.id}`}
                          >
                            {statuses.map((s) => <option key={s} value={s}>{orderStatusLabel[s]}</option>)}
                          </select>
                        </td>
                        <td className="px-4 py-3">
                          <input
                            defaultValue={o.trackingNumber ?? ""}
                            onBlur={(e) => updateOrder(o.id, { trackingNumber: e.target.value.trim() || null })}
                            placeholder="Add tracking"
                            className="w-32 rounded-lg border hairline bg-cream/40 px-2 py-1.5 text-[10px] outline-none focus:border-forest/50"
                            aria-label={`Tracking number for ${o.id}`}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <p className="mt-3 text-[10px] text-forest/35">Status changes are saved locally for the preview. Wire these actions to your commerce backend for live fulfilment.</p>
          </div>
        )}

        {tab === "Products" && (
          <div className="overflow-x-auto rounded-2xl border hairline bg-paper">
            <table className="w-full min-w-[46rem] text-left text-[12px]">
              <thead className="border-b hairline bg-cream/60 text-[9px] font-bold tracking-[0.12em] text-forest/45 uppercase">
                <tr>
                  {["Product", "SKU", "Type", "Price (USD)", "Stock", "Note"].map((h) => (
                    <th key={h} className="px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {allProducts.map((p) => {
                  const rec = stock[p.slug] ?? { sku: "—", stock: 0, reorderAt: 0 };
                  const low = rec.stock <= rec.reorderAt;
                  return (
                    <tr key={p.slug} className="border-b hairline last:border-0">
                      <td className="px-4 py-3 font-medium">{p.name}</td>
                      <td className="px-4 py-3 text-forest/45">{rec.sku}</td>
                      <td className="px-4 py-3 text-forest/50">{p.kind === "bundle" ? "Box" : "Single pack"}</td>
                      <td className="px-4 py-3">
                        {p.kind === "bundle" ? `$${p.bundlePrice?.toFixed(2)}` : `$${p.prices?.["80g"].toFixed(2)}`}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <button onClick={() => setStockValue(p.slug, rec.stock - 1)} className="h-6 w-6 rounded border hairline text-forest/50 hover:bg-cream" aria-label={`Decrease stock for ${p.name}`}>−</button>
                          <span className={`min-w-10 rounded px-2 py-1 text-center font-semibold ${low ? "bg-[#f6e8df] text-[#7a3f27]" : "text-forest/70"}`}>{rec.stock}</span>
                          <button onClick={() => setStockValue(p.slug, rec.stock + 1)} className="h-6 w-6 rounded border hairline text-forest/50 hover:bg-cream" aria-label={`Increase stock for ${p.name}`}>+</button>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[10px]">
                        {low ? <span className="font-semibold text-[#9a4a2a]">Reorder at {rec.reorderAt}</span> : <span className="text-forest/35">In stock</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="px-4 py-3 text-[10px] text-forest/35">Placeholder stock. Synchronise with your commerce backend before launch.</p>
          </div>
        )}

        {tab === "Discounts" && (
          <div className="grid gap-4 sm:grid-cols-2">
            {discounts.map((d) => {
              const uses = orders.filter((o) => o.discountCode === d.code).length;
              return (
                <div key={d.code} className="rounded-2xl border hairline bg-paper p-5">
                  <div className="flex items-start justify-between">
                    <p className="font-display text-lg font-bold tracking-[0.06em]">{d.code}</p>
                    <span className="rounded-full bg-olive/10 px-2.5 py-1 text-[9px] font-bold tracking-[0.1em] text-olive uppercase">Active</span>
                  </div>
                  <p className="mt-1 text-[12px] text-forest/55">{d.label}</p>
                  <p className="mt-3 text-[10px] text-forest/35">
                    Minimum spend {format(d.minimum)} · Used {uses} time{uses === 1 ? "" : "s"} in this browser
                  </p>
                </div>
              );
            })}
            <div className="rounded-2xl border border-dashed hairline p-5 text-[11px] leading-relaxed text-forest/40">
              Discount codes are defined server-side in production, with usage limits, eligibility rules and
              expiry dates. New codes are not created from this preview.
            </div>
          </div>
        )}

        {tab === "Customers" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border hairline bg-paper p-5">
              <h2 className="font-display text-lg font-bold tracking-tight">Ordering customers</h2>
              {orders.length === 0 ? (
                <p className="mt-3 text-[12px] text-forest/45">No customers yet.</p>
              ) : (
                <ul className="mt-4 divide-y hairline">
                  {Array.from(new Map(orders.map((o) => [o.email, o])).values()).map((o) => (
                    <li key={o.email} className="flex items-center justify-between gap-3 py-3 text-[12px]">
                      <div>
                        <p className="font-medium">{o.firstName} {o.lastName}</p>
                        <p className="text-[10px] text-forest/40">{o.email}</p>
                      </div>
                      <span className="text-[10px] text-forest/40">{o.address.country}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="rounded-2xl border hairline bg-paper p-5">
              <h2 className="font-display text-lg font-bold tracking-tight">Newsletter subscribers</h2>
              <p className="mt-1 text-[10px] text-forest/35">Captured locally until an email provider is connected.</p>
              {subscribers.length === 0 ? (
                <p className="mt-3 text-[12px] text-forest/45">No signups yet.</p>
              ) : (
                <ul className="mt-4 divide-y hairline">
                  {subscribers.map((s) => (
                    <li key={s} className="py-2.5 text-[12px] text-forest/65">{s}</li>
                  ))}
                </ul>
              )}
              <p className="mt-4 text-[10px] text-forest/35">Total: {subscribers.length}</p>
            </div>
          </div>
        )}

        {tab === "Reviews" && (
          <div className="space-y-3">
            <p className="text-[11px] text-forest/45">Sample reviews from the product pages. Approving or hiding is stored locally for the preview.</p>
            {products.flatMap((p) =>
              p.reviews.slice(0, 2).map((rev, i) => {
                const key = `${p.slug}-${i}`;
                const hidden = hiddenReviews.includes(key);
                return (
                  <div key={key} className="flex flex-wrap items-start justify-between gap-4 rounded-xl border hairline bg-paper p-4">
                    <div className="max-w-xl">
                      <p className="text-[10px] font-semibold tracking-[0.1em] text-forest/35 uppercase">{p.name} · {rev.name} · {rev.country}</p>
                      <p className="mt-1 text-[12px] font-semibold">{rev.title}</p>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-forest/55">{rev.body}</p>
                    </div>
                    <button
                      onClick={() => {
                        const next = hidden ? hiddenReviews.filter((k) => k !== key) : [...hiddenReviews, key];
                        setHiddenReviews(next);
                        window.localStorage.setItem("mp_hidden_reviews_v1", JSON.stringify(next));
                      }}
                      className={`rounded-full border px-3 py-1.5 text-[9px] font-bold tracking-[0.1em] uppercase ${
                        hidden ? "border-[#b4543c] text-[#9a3f2a]" : "border-forest/25 text-forest/60"
                      }`}
                    >
                      {hidden ? "Hidden" : "Visible"}
                    </button>
                  </div>
                );
              }),
            )}
          </div>
        )}
      </div>
    </div>
  );
}
