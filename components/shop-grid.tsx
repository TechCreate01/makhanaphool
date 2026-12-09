"use client";

import { useMemo, useState } from "react";
import { allProducts, categoryLabel, flavorCategories, type Category } from "@/lib/products";
import { ProductCard } from "./product-card";

type Sort = "bestselling" | "new" | "price-asc" | "price-desc";

const sorts: { id: Sort; label: string }[] = [
  { id: "bestselling", label: "Bestselling" },
  { id: "new", label: "New arrivals" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
];

const priceOf = (p: (typeof allProducts)[number]) =>
  p.kind === "bundle" ? p.bundlePrice ?? 0 : p.prices?.["80g"] ?? 0;

export function ShopGrid({ initialCategory = "all" }: { initialCategory?: Category | "all" }) {
  const [category, setCategory] = useState<Category | "all">(initialCategory);
  const [sort, setSort] = useState<Sort>("bestselling");

  const items = useMemo(() => {
    const filtered =
      category === "all" ? allProducts : allProducts.filter((p) => p.category === category);
    const sorted = [...filtered];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => priceOf(a) - priceOf(b));
        break;
      case "price-desc":
        sorted.sort((a, b) => priceOf(b) - priceOf(a));
        break;
      case "new":
        sorted.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew) || b.rating - a.rating);
        break;
      default:
        sorted.sort((a, b) => Number(!!b.bestseller) - Number(!!a.bestseller) || b.reviewCount - a.reviewCount);
    }
    return sorted;
  }, [category, sort]);

  return (
    <>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
        {flavorCategories.map((c) => {
          const count =
            c.id === "all" ? allProducts.length : allProducts.filter((p) => p.category === c.id).length;
          return (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              aria-pressed={category === c.id}
              className={`shrink-0 rounded-full border px-4 py-2.5 text-[11px] font-semibold whitespace-nowrap transition-all ${
                category === c.id
                  ? "border-forest bg-forest text-cream"
                  : "hairline text-forest/65 hover:border-forest/35 hover:text-forest"
              }`}
            >
              {c.label}
              <span className={`ml-2 text-[9px] ${category === c.id ? "text-cream/50" : "text-forest/30"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t hairline pt-5">
        <p className="text-[11px] text-forest/50">
          Showing <span className="font-semibold text-forest">{items.length}</span>{" "}
          {items.length === 1 ? "product" : "products"}
          {category !== "all" && ` · ${categoryLabel(category as Category)}`}
        </p>
        <label className="flex items-center gap-2 text-[11px] text-forest/50">
          Sort
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="cursor-pointer rounded-full border hairline bg-transparent py-2 pr-8 pl-3 text-[11px] font-semibold text-forest outline-none hover:border-forest/40"
          >
            {sorts.map((s) => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((p, i) => (
          <ProductCard key={p.slug} product={p} index={i} />
        ))}
      </div>

      <p className="mt-14 rounded-xl border hairline bg-paper p-4 text-[10px] leading-relaxed text-forest/40">
        Pricing, pack sizes and availability shown are placeholders for build review. Flavour concepts are
        proposed products, not confirmed SKUs. Ratings and review counts are illustrative until verified
        reviews are imported.
      </p>
    </>
  );
}
