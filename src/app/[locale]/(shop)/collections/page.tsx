"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useParams } from "next/navigation";
import type { Locale } from "@/i18n/navigation";
import { getCollections } from "@/lib/api";
import { COLLECTIONS } from "@/lib/constants";
import { isRTL } from "@/lib/utils";
import type { Collection } from "@/types";
import {
  ArrowRight, ArrowLeft, Crown, Sparkles, Gem, Flower2, TreePine, Flame, Heart,
  Search, Grid3X3, LayoutList, ChevronDown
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

const defaultImages = [
  "https://images.unsplash.com/photo-1594035910387-fea4779426e9?w=800&q=80",
  "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&q=80",
  "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800&q=80",
  "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=800&q=80",
  "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=80",
  "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
  "https://images.unsplash.com/photo-1594035910387-fea4779426e9?w=800&q=80",
  "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&q=80",
];

export default function CollectionsPage() {
  const t = useTranslations("collections");
  const params = useParams();
  const locale = params.locale as Locale;
  const isRtl = isRTL(locale);
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  const [allCollections, setAllCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("name");

  useEffect(() => {
    getCollections()
      .then((res: any) => setAllCollections(res.data || []))
      .catch(() => setAllCollections([]))
      .finally(() => setLoading(false));
  }, []);

  const filteredCollections = allCollections.filter((c) => {
    if (c.isActive === false) return false;
    const searchLower = searchQuery.toLowerCase();
    const nameMatch = c.name.toLowerCase().includes(searchLower);
    const descMatch = (c.description || "").toLowerCase().includes(searchLower);
    const arMatch = (c.nameAr || "").toLowerCase().includes(searchLower);
    return nameMatch || descMatch || arMatch;
  });

  const sortedCollections = [...filteredCollections].sort((a, b) => {
    if (sortBy === "name") {
      return locale === "ar"
        ? (a.nameAr || a.name).localeCompare(b.nameAr || b.name)
        : a.name.localeCompare(b.name);
    }
    return 0;
  });

  const getCollectionMeta = (slug: string) => COLLECTIONS.find((c) => c.slug === slug);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-black-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-br from-gold/20 via-transparent to-rose-gold/20" />
          <Image
            src="https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=1600&q=80"
            alt="Collections"
            fill
            className="object-cover opacity-20"
            priority
          />
        </div>
        <div className="container-luxury relative py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-gold" />
              <span className="text-gold text-sm uppercase tracking-widest font-medium">
                {t("hero.overline")}
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium mb-4">
              {t("hero.title")}
            </h1>
            <p className="text-white/60 text-lg max-w-xl">
              {t("hero.subtitle")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="border-b border-beige dark:border-black-700 bg-white dark:bg-black-900">
        <div className="container-luxury py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("searchPlaceholder")}
                className="w-full pl-9 pr-4 py-2.5 bg-ivory dark:bg-black-800 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold transition-colors"
              />
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3">
              {/* Sort */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-2.5 bg-ivory dark:bg-black-800 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold cursor-pointer"
                >
                  <option value="name">{t("sortByName")}</option>
                  <option value="popular">{t("sortByPopular")}</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              </div>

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

          {/* Results Count */}
          <div className="mt-3 text-sm text-muted-foreground">
            {t("showingResults", { count: sortedCollections.length })}
          </div>
        </div>
      </section>

      {/* Collections Grid/List */}
      <section className="container-luxury py-12 md:py-16">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        ) : sortedCollections.length === 0 ? (
          <div className="text-center py-16">
            <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-display text-xl mb-2">{t("noResults")}</h3>
            <p className="text-muted-foreground">{t("tryDifferentSearch")}</p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedCollections.map((collection, index) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <CollectionCard
                  collection={collection}
                  index={index}
                  locale={locale}
                  isRtl={isRtl}
                  Arrow={Arrow}
                  meta={getCollectionMeta(collection.slug)}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {sortedCollections.map((collection, index) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <CollectionListItem
                  collection={collection}
                  index={index}
                  locale={locale}
                  isRtl={isRtl}
                  Arrow={Arrow}
                  meta={getCollectionMeta(collection.slug)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="container-luxury pb-16">
        <div className="bg-gradient-to-r from-gold/10 to-rose-gold/10 dark:from-gold/5 dark:to-rose-gold/5 rounded-2xl p-8 md:p-12 text-center">
          <Sparkles className="w-10 h-10 text-gold mx-auto mb-4" />
          <h2 className="font-display text-2xl md:text-3xl mb-3">{t("cta.title")}</h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-6">
            {t("cta.subtitle")}
          </p>
          <Link href="/quiz">
            <button className="button-gold">
              {t("cta.button")}
              <Arrow className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}

function CollectionCard({
  collection,
  index,
  locale,
  isRtl,
  Arrow,
  meta,
}: {
  collection: Collection;
  index: number;
  locale: Locale;
  isRtl: boolean;
  Arrow: typeof ArrowRight;
  meta?: (typeof COLLECTIONS)[number];
}) {
  const t = useTranslations("collections");
  const displayName = locale === "ar" && collection.nameAr ? collection.nameAr : collection.name;
  const imgSrc = collection.image || (meta ? defaultImages[COLLECTIONS.indexOf(meta) % defaultImages.length] : defaultImages[index % defaultImages.length]);
  const iconId = meta?.id || collection.slug;

  return (
    <Link
      href={`/collections/${collection.slug}`}
      className="group block relative overflow-hidden rounded-2xl aspect-[4/5] bg-black-800"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={imgSrc}
          alt={displayName}
          fill
          className="object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-700 group-hover:scale-105"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent group-hover:from-black/95 transition-colors duration-500" />

      {/* Content */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <div className="transform group-hover:-translate-y-3 transition-transform duration-500">
          <div className="w-12 h-12 rounded-full bg-gold/20 backdrop-blur-sm flex items-center justify-center mb-4 text-gold group-hover:bg-gold group-hover:text-black transition-colors duration-300">
            {collectionIcons[iconId] || <Sparkles className="w-6 h-6" />}
          </div>
          <h3 className="font-display text-xl md:text-2xl text-white mb-2">
            {displayName}
          </h3>
          <p className="text-white/60 text-sm line-clamp-2 mb-4">
            {collection.description || meta?.description || ""}
          </p>
          <div className="flex items-center gap-2 text-gold text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span>{t("exploreCollection")}</span>
            <Arrow className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Badge */}
      <div className="absolute top-4 right-4">
        <span className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-white text-xs font-medium">
          {t("productsCount", { count: collection.productCount ?? 0 })}
        </span>
      </div>
    </Link>
  );
}

function CollectionListItem({
  collection,
  index,
  locale,
  isRtl,
  Arrow,
  meta,
}: {
  collection: Collection;
  index: number;
  locale: Locale;
  isRtl: boolean;
  Arrow: typeof ArrowRight;
  meta?: (typeof COLLECTIONS)[number];
}) {
  const t = useTranslations("collections");
  const displayName = locale === "ar" && collection.nameAr ? collection.nameAr : collection.name;
  const imgSrc = collection.image || (meta ? defaultImages[COLLECTIONS.indexOf(meta) % defaultImages.length] : defaultImages[index % defaultImages.length]);
  const iconId = meta?.id || collection.slug;

  return (
    <Link
      href={`/collections/${collection.slug}`}
      className="group flex items-center gap-6 p-5 bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 hover:border-gold/50 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-black-800">
        <Image
          src={imgSrc}
          alt={displayName}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold">
            {collectionIcons[iconId] || <Sparkles className="w-4 h-4" />}
          </div>
          <h3 className="font-display text-lg group-hover:text-gold transition-colors">
            {displayName}
          </h3>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {collection.description || meta?.description || ""}
        </p>
      </div>

      {/* Meta */}
      <div className="flex items-center gap-4 flex-shrink-0">
        <span className="text-sm text-muted-foreground">
          {t("productsCount", { count: collection.productCount ?? 0 })}
        </span>
        <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-black transition-colors">
          <Arrow className="w-4 h-4" />
        </div>
      </div>
    </Link>
  );
}
