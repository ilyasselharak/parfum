"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import type { Locale } from "@/i18n/navigation";
import { getBrand } from "@/lib/api";
import { isRTL, formatPrice } from "@/lib/utils";
import type { Product } from "@/types";
import {
  Search, ArrowRight, ArrowLeft, MapPin, Star, ShoppingBag,
  Grid3X3, LayoutList, ChevronDown, Filter, X, Heart, Sparkles,
} from "lucide-react";

export default function BrandDetailPage() {
  const t = useTranslations("brands");
  const params = useParams();
  const locale = params.locale as Locale;
  const slug = params.slug as string;
  const isRtl = isRTL(locale);
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  const [brand, setBrand] = useState<any>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getBrand(slug)
      .then((res: any) => {
        setBrand(res.data);
        setProducts(res.data?.products || []);
      })
      .catch(() => { setBrand(null); setProducts([]); })
      .finally(() => setLoading(false));
  }, [slug]);

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    let p = products.filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    switch (sortBy) {
      case "price-low": p.sort((a, b) => a.basePrice - b.basePrice); break;
      case "price-high": p.sort((a, b) => b.basePrice - a.basePrice); break;
      case "name": p.sort((a, b) => a.name.localeCompare(b.name)); break;
      case "rating": p.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0)); break;
    }
    return p;
  }, [products, sortBy, searchQuery]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!brand) {
    return (
      <div className="container-luxury py-24 text-center">
        <Sparkles className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h1 className="font-display text-2xl mb-2">Marque non trouvée</h1>
        <p className="text-muted-foreground mb-6">Cette marque n'existe pas ou a été retirée.</p>
        <Link href="/marques"><button className="button-gold">Voir toutes les marques</button></Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-black-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-gold/20 via-transparent to-rose-gold/20" />
        </div>
        <div className="container-luxury relative py-16 md:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <Link href="/marques" className="inline-flex items-center gap-2 text-white/60 hover:text-gold text-sm mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Toutes les marques
            </Link>
            <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mb-4">
              <span className="font-display text-2xl font-bold text-gold">{brand.name.charAt(0)}</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium mb-4">{brand.name}</h1>
            {brand.country && (
              <div className="flex items-center gap-2 text-white/60 mb-4">
                <MapPin className="w-4 h-4" />
                <span>{brand.country}</span>
              </div>
            )}
            <p className="text-white/60 text-lg max-w-xl">{brand.description || ""}</p>
            <div className="flex items-center gap-6 mt-6">
              <span className="text-white/80">
                <strong className="text-white text-2xl font-display">{brand.productCount || products.length}</strong>
                <span className="text-sm mr-1">منتج</span>
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-0 z-30 bg-white/80 dark:bg-black-900/80 backdrop-blur-md border-b border-beige dark:border-black-700">
        <div className="container-luxury py-3">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="بحث..."
                className="w-full pl-9 pr-4 py-2 bg-ivory dark:bg-black-800 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold" />
            </div>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none pl-3 pr-8 py-2 bg-ivory dark:bg-black-800 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold cursor-pointer">
              <option value="featured">مميز</option>
              <option value="price-low">السعر تصاعدياً</option>
              <option value="price-high">السعر تنازلياً</option>
              <option value="name">الاسم</option>
              <option value="rating">أفضل تقييماً</option>
            </select>
            <div className="flex-1" />
            <span className="text-sm text-muted-foreground hidden sm:block">{filtered.length} منتج</span>
            <div className="flex items-center bg-ivory dark:bg-black-800 rounded-lg border border-beige dark:border-black-700 p-1">
              <button onClick={() => setViewMode("grid")}
                className={`p-2 rounded-md transition-colors ${viewMode === "grid" ? "bg-gold text-black" : "text-muted-foreground hover:text-foreground"}`}>
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button onClick={() => setViewMode("list")}
                className={`p-2 rounded-md transition-colors ${viewMode === "list" ? "bg-gold text-black" : "text-muted-foreground hover:text-foreground"}`}>
                <LayoutList className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="container-luxury py-8 md:py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-display text-xl mb-2">Aucun produit trouvé</h3>
            <p className="text-muted-foreground">Essayez un autre terme de recherche.</p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((product, index) => (
              <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.05 }}>
                <BrandProductCard product={product} locale={locale} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((product, index) => (
              <motion.div key={product.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: index * 0.03 }}>
                <BrandProductListItem product={product} locale={locale} />
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function BrandProductCard({ product, locale }: { product: Product; locale: Locale }) {
  const displayName = locale === "ar" && product.nameAr ? product.nameAr : product.name;
  const img = product.images?.find((i) => i.isPrimary) || product.images?.[0];
  const variant = product.variants?.find((v) => v.isDefault) || product.variants?.[0];

  return (
    <Link href={`/produit/${product.slug}`} className="group block bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 overflow-hidden hover:border-gold/50 transition-all">
      <div className="relative aspect-[3/4] overflow-hidden bg-ivory dark:bg-black-900">
        <Image src={img?.url || "/images/placeholder.jpg"} alt={displayName} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
        {product.isNew && <span className="absolute top-3 left-3 px-2 py-1 bg-emerald text-white text-xs font-medium rounded-md">Nouveau</span>}
        {product.isBestseller && <span className="absolute top-3 right-3 px-2 py-1 bg-gold text-black text-xs font-medium rounded-md">Meilleure vente</span>}
      </div>
      <div className="p-4">
        <h3 className="font-medium text-sm group-hover:text-gold transition-colors line-clamp-1">{displayName}</h3>
        <div className="flex items-center gap-1 mt-1">
          <Star className="w-3.5 h-3.5 fill-gold text-gold" />
          <span className="text-xs font-medium">{product.averageRating}</span>
          <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
        </div>
        <div className="flex items-baseline gap-2 mt-2">
          <span className="font-display text-lg font-medium">{formatPrice(variant?.price || product.basePrice)}</span>
          {product.compareAtPrice && <span className="text-sm text-muted-foreground line-through">{formatPrice(product.compareAtPrice)}</span>}
        </div>
      </div>
    </Link>
  );
}

function BrandProductListItem({ product, locale }: { product: Product; locale: Locale }) {
  const displayName = locale === "ar" && product.nameAr ? product.nameAr : product.name;
  const img = product.images?.find((i) => i.isPrimary) || product.images?.[0];
  const variant = product.variants?.find((v) => v.isDefault) || product.variants?.[0];

  return (
    <div className="group flex gap-4 p-4 bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 hover:border-gold/50 transition-all">
      <Link href={`/produit/${product.slug}`} className="relative w-32 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-ivory dark:bg-black-900">
        <Image src={img?.url || "/images/placeholder.jpg"} alt={displayName} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
      </Link>
      <div className="flex-1 min-w-0">
        <Link href={`/produit/${product.slug}`}>
          <h3 className="font-medium group-hover:text-gold transition-colors">{displayName}</h3>
        </Link>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{product.shortDescription}</p>
        <div className="flex items-center gap-4 mt-2">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-gold text-gold" />
            <span className="text-sm font-medium">{product.averageRating}</span>
            <span className="text-sm text-muted-foreground">({product.reviewCount})</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-lg font-medium">{formatPrice(variant?.price || product.basePrice)}</span>
            {product.compareAtPrice && <span className="text-sm text-muted-foreground line-through">{formatPrice(product.compareAtPrice)}</span>}
          </div>
        </div>
        <div className="flex items-center gap-2 mt-2">
          {product.isNew && <span className="px-2 py-0.5 bg-emerald/10 text-emerald text-xs font-medium rounded-md">Nouveau</span>}
          {product.isBestseller && <span className="px-2 py-0.5 bg-gold/10 text-gold text-xs font-medium rounded-md">Meilleure vente</span>}
        </div>
      </div>
    </div>
  );
}
