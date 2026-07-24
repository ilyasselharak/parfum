"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useCart } from "@/providers/cart-provider";
import { cn, formatPrice } from "@/lib/utils";
import type { Product, ProductVariant } from "@/types";
import { ProductCard } from "@/components/product/product-card";
import { getProducts } from "@/lib/api";
import { Minus, Plus, ShoppingBag } from "lucide-react";

const SPEC_LABELS: Record<string, string> = {
  concentration: "التركيز",
  gender: "الجنس",
  longevity: "الثبات",
  projection: "الانتشار",
  season: "الموسم",
};

export default function ProductPage({ product }: { product: Product }) {
  const t = useTranslations("products");
  const { addItem } = useCart();

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    product.variants?.find((v) => v.isDefault) || product.variants?.[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const price = selectedVariant?.price || product.basePrice;
  const comparePrice = selectedVariant?.compareAtPrice || product.compareAtPrice;
  const hasDiscount = comparePrice && Number(comparePrice) > Number(price);

  const inStock = product.quantity > 0;

  const handleAddToCart = useCallback(() => {
    if (selectedVariant) {
      addItem({
        productId: product.id,
        variantId: selectedVariant.id,
        product,
        variant: selectedVariant,
        quantity,
        price: Number(price),
      });
    }
  }, [addItem, product, selectedVariant, quantity, price]);

  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  useEffect(() => {
    getProducts({ limit: 20 })
      .then((res: any) => {
        const items = res.data?.products || [];
        setRelatedProducts(
          items
            .filter((p: Product) => p.id !== product.id && (p.brandId === product.brandId || p.gender === product.gender))
            .slice(0, 4)
        );
      })
      .catch(() => setRelatedProducts([]));
  }, [product.id, product.brandId, product.gender]);

  const images = product.images || [];

  const specItems = [
    { key: "concentration", value: product.concentration },
    { key: "gender", value: product.gender },
    { key: "longevity", value: product.longevity },
    { key: "projection", value: product.projection },
    { key: "season", value: product.season },
  ].filter((s) => s.value);

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-beige dark:border-black-700">
        <div className="container-luxury py-3">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-gold transition-colors">الرئيسية</Link>
            <span className="text-muted-foreground/50">/</span>
            <Link href="/produits" className="hover:text-gold transition-colors">العطور</Link>
            <span className="text-muted-foreground/50">/</span>
            <span className="text-foreground line-clamp-1 max-w-[200px]">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container-luxury py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-ivory dark:bg-black-800">
              <Image
                src={images[activeImage]?.url || "/images/placeholder.jpg"}
                alt={images[activeImage]?.alt || product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {images.map((img, i) => (
                  <button
                    key={img.id}
                    onClick={() => setActiveImage(i)}
                    className={cn(
                      "relative w-16 h-20 md:w-20 md:h-24 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-colors",
                      activeImage === i ? "border-gold" : "border-transparent hover:border-beige"
                    )}
                  >
                    <Image src={img.url} alt={img.alt || ""} fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-sm text-gold font-medium mb-1">
              {product.brand?.name}
            </p>
            <h1 className="font-display text-2xl md:text-3xl font-medium mb-2">
              {product.name}
            </h1>
            <p className="text-muted-foreground mb-4">
              {product.shortDescription || product.subtitle}
            </p>

            <div className="flex items-baseline gap-3 mb-4">
              <span className="font-display text-3xl md:text-4xl font-medium">{formatPrice(Number(price))}</span>
              {hasDiscount && (
                <span className="text-lg text-muted-foreground line-through">{formatPrice(Number(comparePrice))}</span>
              )}
            </div>

            <div className="flex items-center gap-2 mb-6">
              <div className={cn("w-2 h-2 rounded-full", inStock ? "bg-green-500" : "bg-red-500")} />
              <span className="text-sm font-medium">
                {inStock ? t("inStock") : t("outOfStock")}
              </span>
            </div>

            {product.variants && product.variants.length > 1 && (
              <div className="mb-6">
                <label className="text-sm font-medium mb-2 block">
                  {t("size")}: <span className="text-gold">{selectedVariant?.name}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant)}
                      className={cn(
                        "px-4 py-2 rounded-lg border text-sm font-medium transition-all",
                        selectedVariant?.id === variant.id
                          ? "border-gold bg-gold/10 text-gold"
                          : "border-beige hover:border-gold/50"
                      )}
                    >
                      {variant.name} - {formatPrice(Number(variant.price))}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-6">
              <label className="text-sm font-medium mb-2 block">{t("quantity")}</label>
              <div className="flex items-center gap-1 w-fit border border-beige rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-ivory transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-ivory transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!inStock}
              className="w-full button-gold disabled:opacity-50 disabled:cursor-not-allowed mb-8"
            >
              <ShoppingBag className="w-5 h-5" />
              {inStock ? t("addToCart") : t("outOfStock")}
            </button>

            {/* Description */}
            <div className="border-t border-beige dark:border-black-700 pt-6 mb-6">
              <h3 className="font-medium mb-2">{t("description")}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Specifications */}
            {specItems.length > 0 && (
              <div className="border-t border-beige dark:border-black-700 pt-6">
                <h3 className="font-medium mb-3">المواصفات</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {specItems.map((item) => (
                    <div key={item.key} className="flex justify-between p-2 rounded-lg bg-ivory dark:bg-black-800">
                      <span className="text-muted-foreground">{SPEC_LABELS[item.key] || item.key}</span>
                      <span className="font-medium">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12 md:mt-16">
            <h2 className="font-display text-2xl md:text-3xl mb-8">{t("related")}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

