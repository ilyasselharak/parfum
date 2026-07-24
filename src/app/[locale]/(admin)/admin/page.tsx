"use client";

import { useState, useEffect } from "react";
import { getDashboard } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { TrendingUp, ShoppingBag, Users, Box } from "lucide-react";

const statusConfig: Record<string, { label: string; color: string }> = {
  PENDING: { label: "En attente", color: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400" },
  PROCESSING: { label: "En traitement", color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400" },
  SHIPPED: { label: "Expédiée", color: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400" },
  DELIVERED: { label: "Livrée", color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" },
  CANCELLED: { label: "Annulée", color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400" },
};

const statCards = [
  { label: "Ventes du Jour", key: "todaySales", format: "price", icon: TrendingUp },
  { label: "Commandes Aujourd'hui", key: "todayOrderCount", format: "number", icon: ShoppingBag },
  { label: "Total Commandes", key: "totalOrders", format: "number", icon: ShoppingBag },
  { label: "Clients", key: "totalCustomers", format: "number", icon: Users },
  { label: "Produits", key: "totalProducts", format: "number", icon: Box },
];

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token) { setLoading(false); return; }
    getDashboard(token)
      .then((res: any) => setData(res.data))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl">Tableau de Bord</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {statCards.map((card) => {
          const Icon = card.icon;
          const value = data?.[card.key];
          return (
            <div key={card.key} className="bg-white dark:bg-black-800 rounded-xl p-5 border border-beige dark:border-black-700">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-muted-foreground">{card.label}</p>
                <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-gold" />
                </div>
              </div>
              <p className="text-2xl font-display font-medium">
                {card.format === "price" ? formatPrice(value || 0) : (value ?? 0)}
              </p>
            </div>
          );
        })}
      </div>

      <div className="bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 overflow-hidden">
        <div className="p-5 border-b border-beige dark:border-black-700">
          <h2 className="font-medium">Commandes Récentes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-beige dark:border-black-700">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">N° Commande</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Client</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Total</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Statut</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Date</th>
              </tr>
            </thead>
            <tbody>
              {(data?.recentOrders || []).map((order: any) => {
                const status = statusConfig[order.status] || statusConfig.PENDING;
                return (
                  <tr key={order.id} className="border-b border-beige/50 dark:border-black-700 hover:bg-ivory/50 dark:hover:bg-black-700/50 transition-colors">
                    <td className="py-3 px-4 font-medium">{order.orderNumber}</td>
                    <td className="py-3 px-4">{order.guestName || order.guestEmail || "—"}</td>
                    <td className="py-3 px-4">{formatPrice(order.total)}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${status.color}`}>
                        {status.label}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString("fr-FR")}
                    </td>
                  </tr>
                );
              })}
              {(!data?.recentOrders || data.recentOrders.length === 0) && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-muted-foreground">
                    Aucune commande récente
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
