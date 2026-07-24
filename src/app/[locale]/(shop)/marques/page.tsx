"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import type { Locale } from "@/i18n/navigation";
import { getBrands } from "@/lib/api";
import type { Brand } from "@/types";
import { isRTL } from "@/lib/utils";
import {
  Search, ArrowRight, ArrowLeft, Gem, Star, MapPin,
  TrendingUp, Sparkles, Crown
} from "lucide-react";

const countryFlags: Record<string, string> = {
  France: "🇫🇷",
  Italy: "🇮🇹",
  USA: "🇺🇸",
  UAE: "🇦🇪",
  "Saudi Arabia": "🇸🇦",
  Spain: "🇪🇸",
  Sweden: "🇸🇪",
  Netherlands: "🇳🇱",
  UK: "🇬🇧",
  Oman: "🇴🇲",
};

export default function MarquesPage() {
  const t = useTranslations("brands");
  const params = useParams();
  const locale = params.locale as Locale;
  const isRtl = isRTL(locale);
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<string>("all");

  useEffect(() => {
    setLoading(true);
    getBrands()
      .then((res: any) => setBrands(res.data?.brands || []))
      .catch(() => setBrands([]))
      .finally(() => setLoading(false));
  }, []);

  // Extract unique countries
  const countries = Array.from(new Set(brands.map((b) => b.country).filter(Boolean))).sort();

  const filtered = brands.filter((b) => {
    const matchesSearch = b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (b.country || "").toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === "all" ? true :
      activeFilter === "featured" ? b.isFeatured :
      b.country === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const featuredBrands = brands.filter((b) => b.isFeatured).slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-black-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-gold/20 via-transparent to-rose-gold/20" />
        </div>
        <div className="container-luxury relative py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <Gem className="w-5 h-5 text-gold" />
              <span className="text-gold text-sm uppercase tracking-widest font-medium">{t("title")}</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium mb-4">
              Nos Marques
            </h1>
            <p className="text-white/60 text-lg max-w-xl">
              Découvrez notre sélection de {brands.length} marques de parfumerie de luxe, des grandes maisons françaises aux créateurs arabes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Brands Strip */}
      {!loading && featuredBrands.length > 0 && (
        <section className="bg-ivory dark:bg-black-800 border-b border-beige dark:border-black-700">
          <div className="container-luxury py-8">
            <div className="flex items-center gap-3 mb-6">
              <Star className="w-4 h-4 text-gold" />
              <span className="text-sm uppercase tracking-widest font-medium text-muted-foreground">Marques en vedette</span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
              {featuredBrands.map((brand, index) => (
                <motion.div
                  key={brand.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <Link
                    href={`/marques/${brand.slug}`}
                    className="group flex flex-col items-center gap-2 p-4 bg-white dark:bg-black-900 rounded-xl hover:shadow-card transition-all duration-300"
                  >
                    <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                      <span className="font-display text-lg font-bold text-gold">
                        {brand.name.charAt(0)}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-center line-clamp-1 group-hover:text-gold transition-colors">
                      {brand.name}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Filters & Search */}
      <section className="sticky top-16 lg:top-20 z-30 bg-white/90 dark:bg-black-900/90 backdrop-blur-xl border-b border-beige dark:border-black-700">
        <div className="container-luxury py-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher une marque..."
                className="w-full pl-9 pr-4 py-2.5 bg-ivory dark:bg-black-800 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  ×
                </button>
              )}
            </div>

            {/* Country Filters */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
              <button
                onClick={() => setActiveFilter("all")}
                className={`px-3 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
                  activeFilter === "all"
                    ? "bg-gold text-black font-medium"
                    : "bg-ivory dark:bg-black-800 text-muted-foreground hover:text-foreground"
                }`}
              >
                Toutes
              </button>
              <button
                onClick={() => setActiveFilter("featured")}
                className={`px-3 py-2 rounded-lg text-sm whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                  activeFilter === "featured"
                    ? "bg-gold text-black font-medium"
                    : "bg-ivory dark:bg-black-800 text-muted-foreground hover:text-foreground"
                }`}
              >
                <Crown className="w-3.5 h-3.5" />
                Vedettes
              </button>
              {countries.map((country) => (
                <button
                  key={country}
                  onClick={() => setActiveFilter(country || "")}
                  className={`px-3 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
                    activeFilter === country
                      ? "bg-gold text-black font-medium"
                      : "bg-ivory dark:bg-black-800 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {countryFlags[country || ""] || "🌍"} {country}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="container-luxury py-8 md:py-12">
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {[...Array(15)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-square bg-ivory dark:bg-black-800 rounded-xl" />
                <div className="mt-3 h-4 bg-ivory dark:bg-black-800 rounded w-3/4 mx-auto" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-display text-xl mb-2">Aucune marque trouvée</h3>
            <p className="text-muted-foreground">Essayez une autre recherche ou filtre.</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground mb-6">{filtered.length} marque(s)</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
              {filtered.map((brand, index) => (
                <motion.div
                  key={brand.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.03 }}
                >
                  <Link
                    href={`/marques/${brand.slug}`}
                    className="group block"
                  >
                    <div className="relative bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 p-6 hover:border-gold/50 hover:shadow-card transition-all duration-300">
                      {brand.isFeatured && (
                        <div className="absolute top-3 right-3">
                          <Star className="w-4 h-4 text-gold fill-gold" />
                        </div>
                      )}
                      <div className="flex flex-col items-center text-center gap-3">
                        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                          <span className="font-display text-2xl md:text-3xl font-bold text-gold">
                            {brand.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-medium text-sm md:text-base group-hover:text-gold transition-colors line-clamp-1">
                            {brand.name}
                          </h3>
                          <div className="flex items-center justify-center gap-1 mt-1">
                            <MapPin className="w-3 h-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">
                              {countryFlags[brand.country || ""] || "🌍"} {brand.country}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <TrendingUp className="w-3 h-3" />
                          <span>{brand.productCount || 0} produits</span>
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-xl" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </section>

      {/* CTA */}
      <section className="container-luxury pb-16">
        <div className="bg-gold/10 dark:bg-gold/5 rounded-2xl p-8 md:p-12 text-center">
          <Sparkles className="w-10 h-10 text-gold mx-auto mb-4" />
          <h2 className="font-display text-2xl md:text-3xl mb-3">Vous ne trouvez pas votre marque ?</h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-6">
            Nous ajoutons régulièrement de nouvelles marques. Contactez-nous pour une demande spéciale.
          </p>
          <Link href="/contact">
            <button className="button-gold">
              Nous contacter
              <Arrow className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
