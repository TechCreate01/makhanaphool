"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { allProducts, products } from "@/lib/products";
import { getProduct } from "@/lib/products";
import { loadOrders, orderStatusLabel, ORDERS_EVENT, type Order } from "@/lib/orders";
import { useCurrency, useToast } from "@/lib/store";
import Image from "next/image";
import { asset } from "@/lib/site";
import { Pouch } from "./pouch";

type Profile = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postcode: string;
  country: string;
};

type Subscription = {
  plan: string;
  frequency: string;
  flavours: string[];
  savedAt: string;
};

const emptyProfile: Profile = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  postcode: "",
  country: "United States",
};

const plans = [
  { id: "monthly", name: "Monthly Snack Box", price: 29, packs: 6, note: "Six 80g packs, once a month" },
  { id: "biweekly", name: "Biweekly Snack Box", price: 26, packs: 6, note: "Six 80g packs, every two weeks" },
  { id: "family", name: "Family Snack Subscription", price: 59, packs: 12, note: "Twelve packs, once a month" },
  { id: "custom", name: "Custom Flavour Subscription", price: 34, packs: 8, note: "Eight packs, your flavours" },
];

const tabs = ["Orders", "Addresses", "Subscription", "Wishlist"] as const;

export function Account() {
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [draft, setDraft] = useState<Profile>(emptyProfile);
  const [signedIn, setSignedIn] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Orders");
  const [orders, setOrders] = useState<Order[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [plan, setPlan] = useState(plans[0].id);
  const [frequency, setFrequency] = useState("Monthly");
  const [flavours, setFlavours] = useState<string[]>(["Himalayan Pink Salt", "Peri Peri"]);
  const [error, setError] = useState("");
  const { format } = useCurrency();
  const { notify } = useToast();

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("mp_account_v1");
      if (saved) {
        const parsed = JSON.parse(saved) as Profile;
        setProfile(parsed);
        setDraft(parsed);
        setSignedIn(true);
      }
      const sub = window.localStorage.getItem("mp_subscription_v1");
      if (sub) setSubscription(JSON.parse(sub) as Subscription);
      const wl = window.localStorage.getItem("mp_wishlist_v1");
      if (wl) setWishlist(JSON.parse(wl) as string[]);
    } catch {
      /* ignore */
    }
    setOrders(loadOrders());
    setHydrated(true);

    const onChange = () => setOrders(loadOrders());
    window.addEventListener(ORDERS_EVENT, onChange);
    return () => window.removeEventListener(ORDERS_EVENT, onChange);
  }, []);

  function signIn(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.firstName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(draft.email)) {
      setError("Enter your first name and a valid email address.");
      return;
    }
    setError("");
    setProfile(draft);
    setSignedIn(true);
    window.localStorage.setItem("mp_account_v1", JSON.stringify(draft));
    notify("Signed in — your details stay on this device.");
  }

  function saveAddress(e: React.FormEvent) {
    e.preventDefault();
    const next = { ...draft };
    setProfile(next);
    window.localStorage.setItem("mp_account_v1", JSON.stringify(next));
    notify("Address saved");
  }

  function saveSubscription() {
    if (flavours.length === 0) {
      notify("Choose at least one flavour.", "error");
      return;
    }
    const sub: Subscription = {
      plan: plans.find((p) => p.id === plan)?.name ?? plans[0].name,
      frequency,
      flavours,
      savedAt: new Date().toISOString(),
    };
    setSubscription(sub);
    window.localStorage.setItem("mp_subscription_v1", JSON.stringify(sub));
    notify("Subscription preference saved");
  }

  function signOut() {
    setSignedIn(false);
    setProfile(emptyProfile);
    setDraft(emptyProfile);
    window.localStorage.removeItem("mp_account_v1");
  }

  if (!hydrated) return <div className="shell py-24 text-center text-sm text-forest/40">Loading…</div>;

  if (!signedIn) {
    return (
      <div className="shell py-14 md:py-20">
        <div className="mx-auto max-w-md">
          <p className="eyebrow text-forest/45">Account</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight">Welcome back.</h1>
          <p className="mt-3 text-sm leading-relaxed text-forest/55">
            Sign in with your email to see orders placed in this browser, save a delivery address and
            manage subscription preferences.
          </p>

          <form onSubmit={signIn} className="mt-8 space-y-4 rounded-2xl border hairline bg-paper p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <label>
                <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.12em] text-forest/45 uppercase">First name</span>
                <input
                  value={draft.firstName}
                  onChange={(e) => setDraft({ ...draft, firstName: e.target.value })}
                  autoComplete="given-name"
                  className="w-full rounded-xl border hairline bg-cream/40 px-4 py-3 text-sm outline-none focus:border-forest/60"
                />
              </label>
              <label>
                <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.12em] text-forest/45 uppercase">Last name</span>
                <input
                  value={draft.lastName}
                  onChange={(e) => setDraft({ ...draft, lastName: e.target.value })}
                  autoComplete="family-name"
                  className="w-full rounded-xl border hairline bg-cream/40 px-4 py-3 text-sm outline-none focus:border-forest/60"
                />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.12em] text-forest/45 uppercase">Email address</span>
              <input
                type="email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                autoComplete="email"
                className="w-full rounded-xl border hairline bg-cream/40 px-4 py-3 text-sm outline-none focus:border-forest/60"
              />
            </label>
            {error && <p className="text-[11px] text-[#9a3f2a]">{error}</p>}
            <button type="submit" className="btn btn-primary w-full">Continue</button>
            <p className="text-[10px] leading-relaxed text-forest/35">
              Preview accounts are stored locally in this browser — no password is set and no data
              leaves your device. Connect a real authentication provider before launch.
            </p>
          </form>

          <p className="mt-5 text-center text-[11px] text-forest/40">
            Prefer to shop as a guest?{" "}
            <Link href="/shop" className="underline underline-offset-4 hover:text-forest">Browse the range</Link>
          </p>
        </div>
      </div>
    );
  }

  const wishlistProducts = wishlist.map((slug) => getProduct(slug)).filter(Boolean);

  return (
    <div className="shell py-12 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b hairline pb-6">
        <div>
          <p className="eyebrow text-forest/45">Your account</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
            {profile.firstName ? `Hello, ${profile.firstName}.` : "Hello."}
          </h1>
          <p className="mt-1 text-[12px] text-forest/45">{profile.email}</p>
        </div>
        <button onClick={signOut} className="text-[10px] font-bold tracking-[0.14em] text-forest/40 uppercase hover:text-forest">
          Sign out
        </button>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            aria-pressed={tab === t}
            className={`rounded-full border px-4 py-2 text-[10.5px] font-bold tracking-[0.1em] uppercase transition ${
              tab === t ? "border-forest bg-forest text-cream" : "hairline text-forest/55 hover:border-forest/35"
            }`}
          >
            {t}
            {t === "Orders" && <span className="ml-2 opacity-50">{orders.length}</span>}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === "Orders" && (
          <div>
            {orders.length === 0 ? (
              <div className="rounded-2xl border hairline bg-paper p-8 text-center">
                <p className="text-sm text-forest/55">No orders yet. Your next crunchy decision awaits.</p>
                <Link href="/shop" className="btn btn-primary mt-5">Shop all flavours</Link>
              </div>
            ) : (
              <ul className="divide-y hairline border-y hairline">
                {orders.map((o) => (
                  <li key={o.id} className="flex flex-wrap items-center gap-4 py-5">
                    <div className="min-w-40 flex-1">
                      <p className="text-sm font-semibold">{o.id}</p>
                      <p className="mt-0.5 text-[11px] text-forest/45">
                        {new Date(o.createdAt).toLocaleDateString("en-GB")} · {o.items.length} lines
                      </p>
                    </div>
                    <span className="rounded-full bg-cream px-3 py-1 text-[9px] font-bold tracking-[0.1em] text-forest/60 uppercase">
                      {orderStatusLabel[o.status]}
                    </span>
                    <span className="text-sm font-semibold">{format(o.total)}</span>
                    <Link href={`/order?id=${o.id}`} className="text-[10px] font-bold tracking-[0.12em] text-forest underline underline-offset-4 uppercase">
                      View
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-4 text-[10px] text-forest/35">
              Orders shown are those placed in this browser. Live accounts read from the orders database.
            </p>
          </div>
        )}

        {tab === "Addresses" && (
          <form onSubmit={saveAddress} className="max-w-xl rounded-2xl border hairline bg-paper p-6">
            <h2 className="font-display text-xl font-bold tracking-tight">Delivery details</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                ["phone", "Phone"],
                ["address", "Address line 1"],
                ["city", "City"],
                ["postcode", "Postcode / ZIP"],
                ["country", "Country"],
              ].map(([key, label]) => (
                <label key={key} className={key === "address" || key === "country" ? "sm:col-span-2" : ""}>
                  <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.12em] text-forest/45 uppercase">{label}</span>
                  <input
                    value={draft[key as keyof Profile] as string}
                    onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
                    className="w-full rounded-xl border hairline bg-cream/40 px-4 py-3 text-sm outline-none focus:border-forest/60"
                  />
                </label>
              ))}
            </div>
            <button type="submit" className="btn btn-primary mt-5">Save address</button>
            <p className="mt-3 text-[10px] text-forest/35">Stored locally in this browser for faster checkout in the preview.</p>
          </form>
        )}

        {tab === "Subscription" && (
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="font-display text-xl font-bold tracking-tight">Build a snack rhythm</h2>
              <p className="mt-2 max-w-lg text-[12.5px] leading-relaxed text-forest/55">
                Choose a plan, frequency and your preferred flavours. Subscription billing is not
                connected in this preview — your preference is saved and no payment is taken.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {plans.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPlan(p.id)}
                    aria-pressed={plan === p.id}
                    className={`rounded-xl border p-4 text-left transition ${
                      plan === p.id ? "border-forest bg-forest text-cream" : "hairline bg-paper hover:border-forest/35"
                    }`}
                  >
                    <p className={`text-sm font-semibold ${plan === p.id ? "text-cream" : "text-forest"}`}>{p.name}</p>
                    <p className={`mt-1 text-[10.5px] ${plan === p.id ? "text-cream/55" : "text-forest/45"}`}>{p.note}</p>
                    <p className={`mt-3 text-[12px] font-bold ${plan === p.id ? "text-gold" : "text-forest/70"}`}>{format(p.price)} / delivery</p>
                  </button>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <label className="text-[10px] font-semibold tracking-[0.12em] text-forest/45 uppercase" htmlFor="frequency">Frequency</label>
                <select
                  id="frequency"
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="rounded-full border hairline bg-paper px-4 py-2 text-[12px] outline-none focus:border-forest/50"
                >
                  {["Monthly", "Every two weeks", "Every six weeks", "Pause anytime"].map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
              </div>

              <div className="mt-6">
                <p className="text-[10px] font-semibold tracking-[0.12em] text-forest/45 uppercase">Preferred flavours</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {products.map((p) => {
                    const active = flavours.includes(p.name);
                    return (
                      <button
                        key={p.slug}
                        onClick={() =>
                          setFlavours((prev) => (active ? prev.filter((f) => f !== p.name) : [...prev, p.name]))
                        }
                        aria-pressed={active}
                        className={`flex items-center gap-2 rounded-full border px-3 py-2 text-[11px] font-medium transition ${
                          active ? "border-forest bg-forest/[0.05]" : "hairline text-forest/55"
                        }`}
                      >
                        <span className="h-2 w-2 rounded-full" style={{ background: p.color.base }} />
                        {p.flavour}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button onClick={saveSubscription} className="btn btn-primary mt-6">Save subscription preference</button>
            </div>

            <aside className="rounded-2xl border hairline bg-paper p-6">
              <p className="eyebrow text-forest/40">Current preference</p>
              {subscription ? (
                <>
                  <h3 className="mt-3 font-display text-lg font-bold">{subscription.plan}</h3>
                  <p className="mt-1 text-[11px] text-forest/45">{subscription.frequency} · saved {new Date(subscription.savedAt).toLocaleDateString("en-GB")}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {subscription.flavours.map((f) => (
                      <li key={f} className="rounded-full bg-cream px-2.5 py-1 text-[10px] text-forest/60">{f}</li>
                    ))}
                  </ul>
                  <p className="mt-5 rounded-lg border border-gold/40 bg-gold/10 p-3 text-[10px] leading-relaxed text-forest/60">
                    Not active — billing not connected. In production, pause, skip and cancel actions
                    are handled by the subscription provider.
                  </p>
                </>
              ) : (
                <p className="mt-3 text-[12px] text-forest/50">No subscription preference saved yet.</p>
              )}
            </aside>
          </div>
        )}

        {tab === "Wishlist" && (
          <div>
            {wishlistProducts.length === 0 ? (
              <div className="rounded-2xl border hairline bg-paper p-8 text-center">
                <p className="text-sm text-forest/55">Nothing saved yet. Tap the heart on a product to keep it here.</p>
                <Link href="/shop" className="btn btn-primary mt-5">Find a flavour</Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
                {wishlistProducts.map((p) => (
                  <Link key={p!.slug} href={`/product/${p!.slug}`} className="group">
                    <div className="relative grid aspect-[4/5] place-items-center rounded-t-[6rem] rounded-b-lg p-6" style={{ background: p!.color.tint }}>
                      {p!.image ? (
                        <Image src={asset(p!.image)} alt={p!.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-contain p-4" />
                      ) : (
                        <Pouch name={p!.name} color={p!.color} weight="" className="h-[80%] w-auto" />
                      )}
                    </div>
                    <p className="mt-3 text-[13px] font-semibold">{p!.name}</p>
                    <p className="text-[11px] text-forest/45">
                      {format(p!.kind === "bundle" ? p!.bundlePrice ?? 0 : p!.prices?.["80g"] ?? 0)}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <p className="mt-12 text-[10px] leading-relaxed text-forest/30">
        Account data in this preview is stored in your browser only. No passwords are collected.
        Total products in catalogue: {allProducts.length}.
      </p>
    </div>
  );
}
