"use client";

import { useState, useEffect } from "react";
import { getProducts } from "@/lib/api";
import type { Product } from "@/types";
import { ProductCard } from "@/components/product/product-card";

export function ProductsGrid() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts({ limit: 50 })
      .then((res: any) => setProducts(res.data?.products || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="section-padding bg-white dark:bg-black-900">
      <div className="container-luxury">
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-display font-medium">
            جميع العطور
          </h2>
          <p className="text-muted-foreground mt-1">
            اكتشف مجموعتنا الكاملة من العطور الفاخرة
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-product bg-ivory dark:bg-black-800 rounded-xl" />
                <div className="mt-3 h-4 bg-ivory dark:bg-black-800 rounded w-3/4" />
                <div className="mt-2 h-4 bg-ivory dark:bg-black-800 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
