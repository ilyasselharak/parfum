"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/providers/auth-provider";
import {
  LayoutDashboard,
  Package,
  Tag,
  ShoppingCart,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
  Store,
  LogOut,
  Layers,
} from "lucide-react";
import { useParams } from "next/navigation";
import type { Locale } from "@/i18n/navigation";
import { useState } from "react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", labelAr: "لوحة التحكم", href: "/admin" },
  { icon: Package, label: "Produits", labelAr: "المنتجات", href: "/admin/produits" },
  { icon: Tag, label: "Marques", labelAr: "العلامات", href: "/admin/marques" },
  { icon: Layers, label: "Collections", labelAr: "المجموعات", href: "/admin/collections" },
  { icon: ShoppingCart, label: "Commandes", labelAr: "الطلبات", href: "/admin/commandes" },
  { icon: Users, label: "Clients", labelAr: "العملاء", href: "/admin/clients" },
  { icon: Settings, label: "Paramètres", labelAr: "الإعدادات", href: "/admin/parametres" },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const params = useParams();
  const locale = params.locale as Locale;
  const isRtl = locale === "ar";
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();

  const Arrow = isRtl ? ChevronRight : ChevronLeft;

  return (
    <aside
      className={cn(
        "fixed top-0 bottom-0 z-40 bg-white dark:bg-black-900 border-r border-beige dark:border-black-700 transition-all duration-300 hidden lg:flex flex-col",
        collapsed ? "w-20" : "w-64"
      )}
      style={{ [isRtl ? "left" : "right"]: "auto", [isRtl ? "right" : "left"]: 0 }}
    >
      <div className="p-6 border-b border-beige dark:border-black-700">
        <div className={cn("flex items-center gap-3", collapsed && "justify-center")}>
          <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center flex-shrink-0">
            <Store className="w-5 h-5 text-black" />
          </div>
          {!collapsed && (
            <div>
              <h1 className="font-display text-lg font-medium leading-tight">Admin</h1>
              <p className="text-[10px] text-muted-foreground">nmirapureparfume</p>
            </div>
          )}
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          const label = locale === "ar" && item.labelAr ? item.labelAr : item.label;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                isActive
                  ? "bg-gold/10 text-gold font-medium"
                  : "text-muted-foreground hover:bg-ivory dark:hover:bg-black-800"
              )}
              title={collapsed ? label : undefined}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* User + Logout section */}
      <div className="p-4 border-t border-beige dark:border-black-700 space-y-3">
        {user && !collapsed && (
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
              <span className="text-xs font-bold text-gold">
                {user.name?.charAt(0).toUpperCase() || "A"}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{user.name || user.email}</p>
              <p className="text-xs text-muted-foreground truncate">{user.email}</p>
            </div>
          </div>
        )}

        <button
          onClick={logout}
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors w-full",
            collapsed && "justify-center"
          )}
          title={collapsed ? (locale === "ar" ? "تسجيل الخروج" : "Déconnexion") : undefined}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span>{locale === "ar" ? "تسجيل الخروج" : "Déconnexion"}</span>}
        </button>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            "flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors",
            collapsed && "justify-center w-full"
          )}
        >
          <Arrow className="w-4 h-4" />
          {!collapsed && <span>{isRtl ? "طي" : "Réduire"}</span>}
        </button>
      </div>
    </aside>
  );
}
