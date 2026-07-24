"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { useCart } from "@/providers/cart-provider";
import { useAuth } from "@/providers/auth-provider";
import { Search, ShoppingBag, User, LogIn, Menu, X } from "lucide-react";
import { useParams } from "next/navigation";
import type { Locale } from "@/i18n/navigation";
import { NAVIGATION } from "@/lib/constants";
import Image from "next/image";

export function Header() {
  const t = useTranslations("navigation");
  const pathname = usePathname();
  const params = useParams();
  const locale = params.locale as Locale;
  const { cart, setIsCartOpen } = useCart();
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-black-900/95 backdrop-blur-md shadow-sm text-foreground transition-all duration-300"
      >
        <div className="container-luxury">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 -ml-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors"
              aria-label={t("menu")}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link href="/" className="flex items-center">
              <Image
                src="/images/logo.png"
                alt="nmirapureparfume"
                width={150}
                height={150}
                className="h-24 w-auto object-contain"
                priority
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {NAVIGATION.main.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-sm font-medium transition-colors duration-300 hover:text-gold",
                    pathname === item.href
                      ? "text-gold"
                      : "text-foreground/80"
                  )}
                >
                  {locale === "ar" && item.labelAr ? item.labelAr : item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors"
                aria-label={t("search")}
              >
                <Search className="w-5 h-5" />
              </button>
              {user ? (
                <Link href="/compte" className="p-2.5 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors">
                  <User className="w-5 h-5" />
                </Link>
              ) : (
                <Link href="/compte/connexion" className="p-2.5 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors">
                  <LogIn className="w-5 h-5" />
                </Link>
              )}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors"
                aria-label={t("cart")}
              >
                <ShoppingBag className="w-5 h-5" />
                {cart.itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gold text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                    {cart.itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute top-0 left-0 h-full w-[80%] max-w-sm bg-white dark:bg-black-900 shadow-lg">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <span className="font-display text-lg font-medium">{t("menu")}</span>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="space-y-1">
                {NAVIGATION.main.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 p-4 rounded-lg hover:bg-ivory dark:hover:bg-black-800 transition-colors font-medium"
                  >
                    {locale === "ar" && item.labelAr ? item.labelAr : item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-start justify-center pt-20" onClick={() => setSearchOpen(false)}>
          <div className="w-full max-w-2xl mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder={t("searchPlaceholder")}
                className="w-full bg-white dark:bg-black-800 rounded-xl pl-12 pr-12 py-4 text-lg shadow-lg border-0 focus:ring-2 focus:ring-gold"
                autoFocus
              />
              <button onClick={() => setSearchOpen(false)} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
