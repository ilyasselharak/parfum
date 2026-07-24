"use client";

import { usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { Menu, X, Search, Bell } from "lucide-react";
import { useState } from "react";

export function AdminHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getTitle = () => {
    if (pathname === "/admin") return "Tableau de Bord";
    if (pathname.startsWith("/admin/produits")) return "Produits";
    if (pathname.startsWith("/admin/marques")) return "Marques";
    if (pathname.startsWith("/admin/commandes")) return "Commandes";
    if (pathname.startsWith("/admin/clients")) return "Clients";
    if (pathname.startsWith("/admin/parametres")) return "Paramètres";
    return "Admin";
  };

  return (
    <>
      <header className="h-16 bg-white dark:bg-black-900 border-b border-beige dark:border-black-700 flex items-center justify-between px-6 sticky top-0 z-30">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 hover:bg-ivory dark:hover:bg-black-800 rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <h2 className="font-medium">{getTitle()}</h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Rechercher..."
              className="pl-9 pr-4 py-2 bg-ivory dark:bg-black-800 rounded-lg text-sm border-0 focus:ring-2 focus:ring-gold w-64"
            />
          </div>
          <button className="relative p-2 hover:bg-ivory dark:hover:bg-black-800 rounded-lg">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
            <span className="text-xs font-bold text-gold">A</span>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute top-0 left-0 bottom-0 w-64 bg-white dark:bg-black-900">
            <div className="p-6">
              <h1 className="font-display text-xl font-medium">Admin</h1>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
