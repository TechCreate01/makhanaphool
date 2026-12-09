import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allProducts, getProduct } from "@/lib/products";
import { ProductDetail } from "@/components/product-detail";

export function generateStaticParams() {
  return allProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };

  const price = product.kind === "bundle" ? product.bundlePrice : product.prices?.["80g"];

  return {
    title: product.name,
    description: `${product.description} From $${price?.toFixed(2)}.`,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.name} · MakhanaPhool`,
      description: product.description,
      images: [{ url: "/images/hero-pouches.jpg", alt: product.name }],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const relatedPool = allProducts.filter((p) => p.slug !== product.slug);
  const sameCategory = relatedPool.filter((p) => p.category === product.category && p.kind === product.kind);
  const related = [...sameCategory, ...relatedPool.filter((p) => !sameCategory.includes(p))].slice(0, 4);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    brand: { "@type": "Brand", name: "MakhanaPhool" },
    category: product.category,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: (product.kind === "bundle" ? product.bundlePrice : product.prices?.["80g"])?.toFixed(2),
      availability: "https://schema.org/PreOrder",
      url: `/product/${product.slug}`,
    },
  };

  return (
    <div className="pb-20 lg:pb-0">
      <ProductDetail product={product} related={related} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </div>
  );
}
