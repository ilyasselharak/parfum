import { notFound } from "next/navigation";
import { SITE_CONFIG } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import ProductPageClient from "@/components/sections/product-page";
import type { Product } from "@/types";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string; locale: string }>;
}

async function fetchProduct(slug: string): Promise<Product | null> {
  try {
    const product = await prisma.product.findFirst({
      where: { OR: [{ id: slug }, { slug }] },
      include: {
        brand: true,
        images: { orderBy: { position: "asc" } },
        variants: { where: { isActive: true }, orderBy: { sortOrder: "asc" } },
        categories: { include: { category: true } },
        collections: { include: { collection: true } },
        notes: { include: { note: true }, orderBy: { type: "asc" } },
      },
    });
    if (!product) return null;
    return {
      ...product,
      categories: product.categories.map((pc) => pc.category),
      collections: product.collections.map((pc) => pc.collection),
      discountPercentage: product.compareAtPrice
        ? Math.round(((product.compareAtPrice - product.basePrice) / product.compareAtPrice) * 100)
        : undefined,
    } as unknown as Product;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, locale } = await params;
  const product = await fetchProduct(slug);

  if (!product) {
    return {
      title: SITE_CONFIG.name,
      description: SITE_CONFIG.description,
      alternates: { canonical: `/${locale}/produit/${slug}` },
    };
  }

  const title = product.metaTitle || product.name;
  const description = product.metaDescription || product.shortDescription || product.description || "";
  const keywords = product.metaKeywords || "";
  const canonical = product.canonicalUrl || `/${locale}/produit/${product.slug}`;
  const ogImage = product.images?.[0]?.url || `${SITE_CONFIG.url}/images/og-default.jpg`;
  const defaultVariant = product.variants?.find((v) => v.isDefault) || product.variants?.[0];
  const price = defaultVariant?.price || product.basePrice;
  const inStock = product.quantity > 0 || product.variants?.some((v) => v.quantity > 0);

  return {
    title: `${title} | ${SITE_CONFIG.name}`,
    description,
    keywords,
    alternates: {
      canonical,
      languages: {
        fr: `/fr/produit/${product.slug}`,
        ar: `/ar/produit/${product.slug}`,
        "x-default": `/fr/produit/${product.slug}`,
      },
    },
    openGraph: {
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      url: canonical,
      siteName: SITE_CONFIG.name,
      images: [{ url: ogImage, width: 1200, height: 630 }],
      locale: locale === "ar" ? "ar_MA" : "fr_FR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      images: [ogImage],
    },
    robots: { index: true, follow: true },
    other: {
      "product:price:amount": String(price),
      "product:price:currency": "MAD",
      "product:availability": inStock ? "in stock" : "out of stock",
    },
  };
}

function ProductJsonLd({ product }: { product: Product }) {
  const defaultVariant = product.variants?.find((v) => v.isDefault) || product.variants?.[0];
  const price = defaultVariant?.price || product.basePrice;
  const inStock = product.quantity > 0 || product.variants?.some((v) => v.quantity > 0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription || product.description || "",
    image: product.images?.[0]?.url,
    sku: product.slug,
    brand: product.brand ? {
      "@type": "Brand",
      name: product.brand.name,
    } : undefined,
    offers: {
      "@type": "Offer",
      price,
      priceCurrency: "MAD",
      availability: inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `https://nmirapureparfume.com/fr/produit/${product.slug}`,
    },
    aggregateRating: product.reviewCount > 0 ? {
      "@type": "AggregateRating",
      ratingValue: product.averageRating,
      reviewCount: product.reviewCount,
    } : undefined,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default async function ProductPageRoute({ params }: Props) {
  const { slug, locale } = await params;
  const product = await fetchProduct(slug);
  if (!product) notFound();
  return (
    <>
      <ProductJsonLd product={product} />
      <ProductPageClient product={product} />
    </>
  );
}
