"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useParams } from "next/navigation";
import type { Locale } from "@/i18n/navigation";
import { COLLECTIONS } from "@/lib/constants";
import { getCollection } from "@/lib/api";
import { isRTL } from "@/lib/utils";
import type { Product } from "@/types";
import {
  ArrowRight, ArrowLeft, Grid3X3, LayoutList,
  ChevronDown, X, Filter, Heart, ShoppingBag, Star, Sparkles,
  Crown, Gem, Flower2, TreePine, Flame
} from "lucide-react";

const collectionIcons: Record<string, React.ReactNode> = {
  "for-him": <Crown className="w-6 h-6" />,
  "for-her": <Sparkles className="w-6 h-6" />,
  unisex: <Gem className="w-6 h-6" />,
  niche: <Flower2 className="w-6 h-6" />,
  luxury: <Crown className="w-6 h-6" />,
  arabic: <TreePine className="w-6 h-6" />,
  new: <Flame className="w-6 h-6" />,
  bestseller: <Heart className="w-6 h-6" />,
};

const collectionHeroImages: Record<string, string> = {
  "pour-lui": "https://images.unsplash.com/photo-1594035910387-fea4779426e9?w=1600&q=80",
  "pour-elle": "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=1600&q=80",
  unisexe: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=1600&q=80",
  "parfums-de-niche": "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=1600&q=80",
  luxe: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=1600&q=80",
  "parfums-arabes": "https://images.unsplash.com/photo-1541643600914-78b084683601?w=1600&q=80",
  nouveautes: "https://images.unsplash.com/photo-1594035910387-fea4779426e9?w=1600&q=80",
  "meilleures-ventes": "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=1600&q=80",
};

export default function CollectionDetailPage() {
  const t = useTranslations("collections");
  const params = useParams();
  const locale = params.locale as Locale;
  const slug = params.slug as string;
  const isRtl = isRTL(locale);
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getCollection(slug)
      .then((res: any) => {
        if (res.data?.products) {
          setProducts(res.data.products.map((pc: any) => pc.product));
        } else {
          setProducts([]);
        }
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [slug]);

  const collection = COLLECTIONS.find((c) => c.slug === slug);

  const collectionProducts = useMemo(() => {
    if (!collection) return [];
    return products.filter((product) => {
      if (slug === "nouveautes") return product.isNew;
      if (slug === "meilleures-ventes") return product.isBestseller;
      if (slug === "luxe") return product.basePrice >= 2000;
      if (slug === "pour-lui") return product.gender === "MEN";
      if (slug === "pour-elle") return product.gender === "WOMEN";
      if (slug === "unisexe") return product.gender === "UNISEX";
      return true;
    });
  }, [slug, collection, products]);

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [showFilters, setShowFilters] = useState(false);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const sortedProducts = useMemo(() => {
    let products = [...collectionProducts];
    
    // Filter by price
    products = products.filter(
      (p) => p.basePrice >= priceRange[0] && p.basePrice <= priceRange[1]
    );
    
    // Sort
    switch (sortBy) {
      case "price-low":
        products.sort((a, b) => a.basePrice - b.basePrice);
        break;
      case "price-high":
        products.sort((a, b) => b.basePrice - a.basePrice);
        break;
      case "name":
        products.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "rating":
        products.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));
        break;
      case "newest":
        products.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        // featured - keep original order
        break;
    }
    
    return products;
  }, [collectionProducts, sortBy, priceRange]);

  if (!collection) {
    return (
      <div className="container-luxury py-24 text-center">
        <Sparkles className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h1 className="font-display text-2xl mb-2">{t("collectionNotFound")}</h1>
        <p className="text-muted-foreground mb-6">{t("collectionNotFoundDesc")}</p>
        <Link href="/collections">
          <button className="button-gold">
            {t("backToCollections")}
            <Arrow className="w-4 h-4" />
          </button>
        </Link>
      </div>
    );
  }

  const displayName = locale === "ar" && collection.nameAr ? collection.nameAr : collection.name;
  const heroImage = collectionHeroImages[collection.slug] || collectionHeroImages["pour-lui"];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-black-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt={displayName}
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black-900 via-black-900/60 to-transparent" />
        </div>
        <div className="container-luxury relative py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 text-white/60 hover:text-gold text-sm mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {t("backToCollections")}
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-gold">
                {collectionIcons[collection.id] || <Sparkles className="w-6 h-6" />}
              </div>
              <span className="text-gold text-sm uppercase tracking-widest font-medium">
                {t("collection")}
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium mb-4">
              {displayName}
            </h1>
            <p className="text-white/60 text-lg max-w-xl">
              {collection.description}
            </p>
            <div className="flex items-center gap-6 mt-6">
              <span className="text-white/80">
                <strong className="text-white text-2xl font-display">{sortedProducts.length}</strong>
                <span className="text-sm ml-1">{t("products")}</span>
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filters Bar */}
      <section className="sticky top-0 z-30 bg-white/80 dark:bg-black-900/80 backdrop-blur-md border-b border-beige dark:border-black-700">
        <div className="container-luxury py-3">
          <div className="flex items-center gap-4">
            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                showFilters
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-beige dark:border-black-700 hover:border-gold/50"
              }`}
            >
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">{t("filters")}</span>
              {showFilters && <X className="w-4 h-4" />}
            </button>

            <div className="h-6 w-px bg-beige dark:bg-black-700" />

            {/* Sort */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none pl-3 pr-8 py-2 bg-ivory dark:bg-black-800 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold cursor-pointer"
              >
                <option value="featured">{t("sortFeatured")}</option>
                <option value="price-low">{t("sortPriceLow")}</option>
                <option value="price-high">{t("sortPriceHigh")}</option>
                <option value="name">{t("sortName")}</option>
                <option value="rating">{t("sortRating")}</option>
                <option value="newest">{t("sortNewest")}</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>

            <div className="flex-1" />

            {/* Results Count */}
            <span className="text-sm text-muted-foreground hidden sm:block">
              {t("showingResults", { count: sortedProducts.length })}
            </span>

            {/* View Mode */}
            <div className="flex items-center bg-ivory dark:bg-black-800 rounded-lg border border-beige dark:border-black-700 p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === "grid"
                    ? "bg-gold text-black"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === "list"
                    ? "bg-gold text-black"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <LayoutList className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Panel */}
      {showFilters && (
        <motion.section
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="bg-ivory dark:bg-black-800 border-b border-beige dark:border-black-700 overflow-hidden"
        >
          <div className="container-luxury py-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Price Range */}
              <div>
                <h4 className="font-medium mb-3">{t("priceRange")}</h4>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                    className="w-24 px-3 py-2 bg-white dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm"
                    placeholder="Min"
                  />
                  <span className="text-muted-foreground">-</span>
                  <input
                    type="number"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="w-24 px-3 py-2 bg-white dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm"
                    placeholder="Max"
                  />
                  <span className="text-sm text-muted-foreground">MAD</span>
                </div>
              </div>

              {/* Quick Filters */}
              <div>
                <h4 className="font-medium mb-3">{t("quickFilters")}</h4>
                <div className="flex flex-wrap gap-2">
                  {["bestseller", "new", "limited", "sale"].map((filter) => (
                    <button
                      key={filter}
                      className="px-3 py-1.5 bg-white dark:bg-black-900 rounded-full border border-beige dark:border-black-700 text-sm hover:border-gold/50 transition-colors"
                    >
                      {t(`filter${filter.charAt(0).toUpperCase() + filter.slice(1)}`)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reset */}
              <div className="flex items-end">
                <button
                  onClick={() => {
                    setPriceRange([0, 5000]);
                    setSortBy("featured");
                  }}
                  className="text-sm text-gold hover:text-gold-400 transition-colors"
                >
                  {t("resetFilters")}
                </button>
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* Products */}
      <section className="container-luxury py-8 md:py-12">
        {sortedProducts.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-display text-xl mb-2">{t("noProducts")}</h3>
            <p className="text-muted-foreground">{t("noProductsDesc")}</p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {sortedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <ProductCard
                  product={product}
                  locale={locale}
                  isInWishlist={wishlist.has(product.id)}
                  onToggleWishlist={() => toggleWishlist(product.id)}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {sortedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.03 }}
              >
                <ProductListItem
                  product={product}
                  locale={locale}
                  isInWishlist={wishlist.has(product.id)}
                  onToggleWishlist={() => toggleWishlist(product.id)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function ProductCard({
  product,
  locale,
  isInWishlist,
  onToggleWishlist,
}: {
  product: Product;
  locale: Locale;
  isInWishlist: boolean;
  onToggleWishlist: () => void;
}) {
  const t = useTranslations("collections");
  const displayName = locale === "ar" && product.nameAr ? product.nameAr : product.name;
  const primaryImage = product.images.find((img) => img.isPrimary) || product.images[0];
  const defaultVariant = product.variants.find((v) => v.isDefault) || product.variants[0];

  return (
    <div className="group bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 overflow-hidden hover:border-gold/50 transition-all duration-300">
      {/* Image */}
      <Link href={`/produit/${product.slug}`} className="block relative aspect-[3/4] overflow-hidden bg-ivory dark:bg-black-900">
        <Image
          src={primaryImage?.url || "/images/placeholder.jpg"}
          alt={displayName}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="px-2 py-1 bg-emerald text-white text-xs font-medium rounded-md">
              {t("badgeNew")}
            </span>
          )}
          {product.isBestseller && (
            <span className="px-2 py-1 bg-gold text-black text-xs font-medium rounded-md">
              {t("badgeBestseller")}
            </span>
          )}
          {product.isLimited && (
            <span className="px-2 py-1 bg-rose-gold text-white text-xs font-medium rounded-md">
              {t("badgeLimited")}
            </span>
          )}
          {product.compareAtPrice && (
            <span className="px-2 py-1 bg-red-500 text-white text-xs font-medium rounded-md">
              -{Math.round((1 - product.basePrice / product.compareAtPrice) * 100)}%
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={(e) => {
            e.preventDefault();
            onToggleWishlist();
          }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-black-800/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gold hover:text-black"
        >
          <Heart className={`w-4 h-4 ${isInWishlist ? "fill-red-500 text-red-500" : ""}`} />
        </button>

        {/* Quick Add */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button className="w-full py-2.5 bg-gold text-black text-sm font-medium rounded-lg hover:bg-gold-400 transition-colors flex items-center justify-center gap-2">
            <ShoppingBag className="w-4 h-4" />
            {t("addToCart")}
          </button>
        </div>
      </Link>

      {/* Info */}
      <div className="p-4">
        <Link href={`/produit/${product.slug}`}>
          <p className="text-xs text-muted-foreground mb-1">{product.brand?.name || ""}</p>
          <h3 className="font-medium text-sm mb-2 group-hover:text-gold transition-colors line-clamp-1">
            {displayName}
          </h3>
        </Link>
        
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-gold text-gold" />
            <span className="text-xs font-medium">{product.averageRating}</span>
          </div>
          <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-display text-lg font-medium">{defaultVariant?.price || product.basePrice} MAD</span>
          {product.compareAtPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {product.compareAtPrice} MAD
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function ProductListItem({
  product,
  locale,
  isInWishlist,
  onToggleWishlist,
}: {
  product: Product;
  locale: Locale;
  isInWishlist: boolean;
  onToggleWishlist: () => void;
}) {
  const t = useTranslations("collections");
  const displayName = locale === "ar" && product.nameAr ? product.nameAr : product.name;
  const primaryImage = product.images.find((img) => img.isPrimary) || product.images[0];
  const defaultVariant = product.variants.find((v) => v.isDefault) || product.variants[0];

  return (
    <div className="group flex gap-4 p-4 bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 hover:border-gold/50 transition-all duration-300">
      {/* Image */}
      <Link href={`/produit/${product.slug}`} className="relative w-32 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-ivory dark:bg-black-900">
        <Image
          src={primaryImage?.url || "/images/placeholder.jpg"}
          alt={displayName}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-4">
          <div>
          <p className="text-xs text-muted-foreground mb-1">{product.brand?.name || ""}</p>
            <Link href={`/produit/${product.slug}`}>
              <h3 className="font-medium group-hover:text-gold transition-colors">
                {displayName}
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {product.shortDescription}
            </p>
          </div>
          <button
            onClick={onToggleWishlist}
            className="w-8 h-8 rounded-full bg-ivory dark:bg-black-700 flex items-center justify-center flex-shrink-0 hover:bg-gold hover:text-black transition-colors"
          >
            <Heart className={`w-4 h-4 ${isInWishlist ? "fill-red-500 text-red-500" : ""}`} />
          </button>
        </div>

        <div className="flex items-center gap-4 mt-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-gold text-gold" />
            <span className="text-sm font-medium">{product.averageRating}</span>
            <span className="text-sm text-muted-foreground">({product.reviewCount})</span>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="font-display text-xl font-medium">{defaultVariant?.price || product.basePrice} MAD</span>
            {product.compareAtPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {product.compareAtPrice} MAD
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 mt-3">
          {product.isNew && (
            <span className="px-2 py-1 bg-emerald/10 text-emerald text-xs font-medium rounded-md">
              {t("badgeNew")}
            </span>
          )}
          {product.isBestseller && (
            <span className="px-2 py-1 bg-gold/10 text-gold text-xs font-medium rounded-md">
              {t("badgeBestseller")}
            </span>
          )}
          {product.isLimited && (
            <span className="px-2 py-1 bg-rose-gold/10 text-rose-gold text-xs font-medium rounded-md">
              {t("badgeLimited")}
            </span>
          )}
        </div>
      </div>

      {/* Add to Cart */}
      <div className="flex items-center flex-shrink-0">
        <button className="px-4 py-2 bg-gold text-black text-sm font-medium rounded-lg hover:bg-gold-400 transition-colors flex items-center gap-2">
          <ShoppingBag className="w-4 h-4" />
          {t("addToCart")}
        </button>
      </div>
    </div>
  );
}
