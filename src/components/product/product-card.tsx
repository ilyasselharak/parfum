"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn, formatPrice } from "@/lib/utils";
import { ShoppingCart, Check } from "lucide-react";
import { useCart } from "@/providers/cart-provider";
import { toast } from "sonner";
import type { Product, ProductVariant } from "@/types";

interface ProductCardProps {
  product: Product;
  index?: number;
  className?: string;
}

export function ProductCard({
  product,
  index = 0,
  className,
}: ProductCardProps) {
  const { cart, addItem, removeItem } = useCart();

  const variants = product.variants || [];
  const defaultVariant = variants.find((v) => v.isDefault) || variants[0];
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(defaultVariant);

  const activeVariant = selectedVariant || defaultVariant;
  const price = activeVariant?.price || product.basePrice;
  const comparePrice = activeVariant?.compareAtPrice || product.compareAtPrice;
  const hasDiscount = comparePrice && comparePrice > price;

  const cartItem = cart.items.find(
    (i) => i.productId === product.id && (i.variantId === activeVariant?.id || (!i.variantId && !activeVariant))
  );

  const handleToggleCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (cartItem) {
      removeItem(cartItem.id);
      toast.success(`تمت إزالة ${product.name} من السلة`);
    } else {
      addItem({
        productId: product.id,
        variantId: activeVariant?.id,
        product,
        variant: activeVariant,
        quantity: 1,
        price: Number(price),
      });
      toast.success(`تمت إضافة ${product.name} إلى السلة`);
    }
  };

  return (
    <Link href={`/produit/${product.slug}`} className={cn("group block h-full", className)}>
      <div className="rounded-xl overflow-hidden bg-ivory dark:bg-black-800 border border-beige dark:border-black-700 hover:border-gold/30 transition-colors h-full flex flex-col">
        <div className="relative aspect-product overflow-hidden bg-ivory dark:bg-black-900">
          <Image
            src={product.images[0]?.url || "/images/placeholder.jpg"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            priority={index < 4}
          />
          {hasDiscount && (
            <span className="absolute top-3 left-3 px-2 py-0.5 bg-gold text-black text-[10px] font-semibold uppercase rounded-full">
              -{Math.round((Number(comparePrice) - Number(price)) / Number(comparePrice) * 100)}%
            </span>
          )}
        </div>
        <div className="p-4 flex flex-col flex-1">
          <p className="text-xs text-gold font-medium mb-0.5">
            {product.brand?.name}
          </p>
          <h3 className="font-medium text-sm leading-snug line-clamp-2">
            {product.name}
          </h3>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="font-display text-lg font-medium">
              {formatPrice(Number(price))}
            </span>
            {hasDiscount && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(Number(comparePrice))}
              </span>
            )}
          </div>
          {variants.length > 1 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {variants.map((v) => (
                <button
                  key={v.id}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSelectedVariant(v);
                  }}
                  className={cn(
                    "px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors",
                    activeVariant?.id === v.id
                      ? "border-gold bg-gold/10 text-gold"
                      : "border-beige dark:border-black-600 text-muted-foreground hover:border-gold/50"
                  )}
                >
                  {v.name}
                </button>
              ))}
            </div>
          )}
          <div className="mt-auto pt-3">
            <button
              onClick={handleToggleCart}
              className={cn(
                "flex items-center justify-center gap-1.5 py-2 w-full text-sm font-medium rounded-lg transition-colors",
                cartItem
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-gold/10 text-gold hover:bg-gold hover:text-black"
              )}
            >
              {cartItem ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
              {cartItem ? "إزالة" : "أضف إلى السلة"}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
