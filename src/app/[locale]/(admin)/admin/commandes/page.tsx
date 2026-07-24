"use client";

import { useState, useEffect } from "react";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";
import { getOrders, updateOrderStatus } from "@/lib/api";
import { SITE_CONFIG } from "@/lib/constants";
import {
  Search, Eye, Package, Truck, CheckCircle, XCircle, Clock, Filter, X, Printer
} from "lucide-react";

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  PENDING: { label: "En attente", color: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400", icon: Clock },
  PROCESSING: { label: "En traitement", color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400", icon: Package },
  SHIPPED: { label: "Expédiée", color: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400", icon: Truck },
  DELIVERED: { label: "Livrée", color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400", icon: CheckCircle },
  CANCELLED: { label: "Annulée", color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400", icon: XCircle },
};

interface OrderItem {
  id: string;
  productName: string;
  variantName?: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
}

interface Order {
  id: string;
  orderNumber: string;
  guestEmail?: string;
  guestPhone?: string;
  guestName?: string;
  guestCity?: string;
  guestAddress?: string;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  subtotal: number;
  shippingCost?: number;
  total: number;
  items: OrderItem[];
  createdAt: string;
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token) {
      setLoading(false);
      return;
    }
    setLoading(true);
    getOrders(token)
      .then((res: any) => setOrders(res.data?.orders || []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = orders.filter((o) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = (o.guestName || "").toLowerCase().includes(q) ||
      (o.guestEmail || "").toLowerCase().includes(q) ||
      o.orderNumber.toLowerCase().includes(q) ||
      (o.guestPhone || "").includes(q) ||
      (o.guestCity || "").toLowerCase().includes(q);
    const matchesStatus = filterStatus === "all" ? true : o.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const printOrder = (order: Order) => {
    const w = window.open("", "_blank");
    if (!w) return;

    w.document.write(`
      <html><head>
      <title>Impression ${order.orderNumber}</title>
      <style>
        @page { margin: 0; size: 10cm 10cm; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; padding: 5mm; color: #000; width: 10cm; }
        .header { text-align: center; margin-bottom: 5px; }
        .header h1 { font-size: 16px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; }
        .header .phone { font-size: 10px; color: #555; margin-top: 1px; }
        .divider { border: none; border-top: 2px solid #000; margin: 5px 0; }
        .divider-sm { border: none; border-top: 1px dashed #999; margin: 4px 0; }
        .info-grid { display: flex; flex-wrap: wrap; gap: 2px 0; margin: 3px 0; }
        .info-grid .row { display: flex; justify-content: space-between; width: 100%; font-size: 11px; }
        .info-grid .label { color: #666; }
        .info-grid .value { font-weight: 600; }
        .section-title { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 3px; color: #333; }
        table { width: 100%; border-collapse: collapse; font-size: 10px; margin: 3px 0; }
        th { text-align: left; padding: 3px 0; border-bottom: 2px solid #000; font-size: 9px; text-transform: uppercase; color: #555; }
        td { padding: 2px 0; }
        .item-name { font-weight: 600; }
        .item-variant { font-size: 9px; color: #666; }
        .total-row { display: flex; justify-content: space-between; font-size: 11px; padding: 2px 0; }
        .total-row.final { font-size: 14px; font-weight: 800; border-top: 2px solid #000; padding-top: 3px; margin-top: 2px; }
        .footer { text-align: center; font-size: 9px; color: #666; margin-top: 6px; font-style: italic; }
        .badge { display: inline-block; border: 1px solid #000; padding: 1px 6px; font-size: 8px; font-weight: 700; letter-spacing: 0.5px; margin-top: 3px; }
      </style></head><body>
        <div class="header">
          <h1>${SITE_CONFIG.name}</h1>
          <div class="phone">${SITE_CONFIG.phones[0]}</div>
          <div class="badge">COMMANDE</div>
        </div>
        <hr class="divider">
        <div class="info-grid">
          <div class="row">
            <span class="label">N° de commande</span>
            <span class="value">${order.orderNumber}</span>
          </div>
          <div class="row">
            <span class="label">Date</span>
            <span class="value">${new Date(order.createdAt).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</span>
          </div>
        </div>
        <hr class="divider-sm">
        <div class="section-title">Client</div>
        <div class="info-grid">
          <div class="row">
            <span class="value">${order.guestName || "—"}</span>
            <span class="value">${order.guestPhone || "—"}</span>
          </div>
          <div class="row">
            <span class="value" style="color:#666">${order.guestCity || ""}${order.guestCity && order.guestAddress ? " — " : ""}${order.guestAddress || ""}</span>
          </div>
        </div>
        <hr class="divider-sm">
        <div class="total-row"><span>Sous-total</span><span>${formatPrice(order.subtotal)}</span></div>
        <div class="total-row"><span>Livraison</span><span>${!order.shippingCost ? "Gratuite" : formatPrice(order.shippingCost)}</span></div>
        <div class="total-row final"><span>Total à payer</span><span>${formatPrice(order.total)}</span></div>
        <div class="total-row" style="font-size:9px;color:#666"><span>Paiement</span><span>${order.paymentMethod === "CASH_ON_DELIVERY" ? "Espèces à la livraison" : order.paymentMethod}</span></div>
        <hr class="divider">
        <div class="footer">Merci pour votre confiance !</div>
      </body></html>
    `);
    w.document.close();
    w.focus();
    setTimeout(() => w.print(), 300);
  };

  const updateStatus = async (orderId: string, newStatus: string) => {
    const token = localStorage.getItem("auth_token");
    if (!token) { toast.error("Vous devez être connecté"); return; }
    const prev = orders.find((o) => o.id === orderId);
    setOrders(orders.map((o) => o.id === orderId ? { ...o, status: newStatus } : o));
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
    try {
      await updateOrderStatus(orderId, { status: newStatus }, token);
      toast.success("Statut mis à jour");
    } catch (err: any) {
      toast.error(err.message || "Erreur");
      if (prev) setOrders(orders.map((o) => o.id === orderId ? prev : o));
      if (selectedOrder && selectedOrder.id === orderId) setSelectedOrder({ ...selectedOrder, status: prev?.status || selectedOrder.status });
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl">Commandes</h1>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher par client, n° commande, téléphone..."
            className="w-full pl-9 pr-4 py-2 bg-white dark:bg-black-800 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 bg-white dark:bg-black-800 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold"
          >
            <option value="all">Tous les statuts</option>
            <option value="PENDING">En attente</option>
            <option value="PROCESSING">En traitement</option>
            <option value="SHIPPED">Expédiée</option>
            <option value="DELIVERED">Livrée</option>
            <option value="CANCELLED">Annulée</option>
          </select>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">{filtered.length} commande(s)</p>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-beige dark:border-black-700 bg-ivory dark:bg-black-900">
                  <th className="text-left py-3 px-4 font-medium">N°</th>
                  <th className="text-left py-3 px-4 font-medium">Client</th>
                  <th className="text-left py-3 px-4 font-medium">Téléphone</th>
                  <th className="text-left py-3 px-4 font-medium">Total</th>
                  <th className="text-left py-3 px-4 font-medium">Articles</th>
                  <th className="text-left py-3 px-4 font-medium">Statut</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order) => {
                  const status = statusConfig[order.status] || statusConfig.PENDING;
                  const StatusIcon = status.icon;
                  return (
                    <tr key={order.id} className="border-b border-beige/50 dark:border-black-700 hover:bg-ivory/50 dark:hover:bg-black-700/50 transition-colors">
                      <td className="py-3 px-4 font-medium">{order.orderNumber}</td>
                      <td className="py-3 px-4">{order.guestName || order.guestEmail || "—"}</td>
                      <td className="py-3 px-4 text-muted-foreground">{order.guestPhone || "—"}</td>
                      <td className="py-3 px-4 font-medium">{formatPrice(order.total)}</td>
                      <td className="py-3 px-4">{order.items?.length || 0}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${status.color}`}>
                          <StatusIcon className="w-3 h-3" />
                          {status.label}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="p-1.5 hover:bg-ivory dark:hover:bg-black-700 rounded-lg text-muted-foreground hover:text-gold"
                            title="Voir les détails"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => printOrder(order)}
                            className="p-1.5 hover:bg-ivory dark:hover:bg-black-700 rounded-lg text-muted-foreground hover:text-gold"
                            title="Imprimer"
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white dark:bg-black-800 rounded-xl p-6 max-w-lg w-full shadow-luxury-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg">Commande {selectedOrder.orderNumber}</h3>
              <div className="flex items-center gap-2">
                <button onClick={() => printOrder(selectedOrder)} className="p-1.5 hover:bg-ivory dark:hover:bg-black-700 rounded-lg text-muted-foreground hover:text-gold" title="Imprimer">
                  <Printer className="w-4 h-4" />
                </button>
                <button onClick={() => setSelectedOrder(null)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-ivory dark:bg-black-900 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">Client</p>
                  <p className="font-medium">{selectedOrder.guestName || selectedOrder.guestEmail || "—"}</p>
                </div>
                <div className="bg-ivory dark:bg-black-900 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">Téléphone</p>
                  <p className="font-medium">{selectedOrder.guestPhone || "—"}</p>
                </div>
                <div className="bg-ivory dark:bg-black-900 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">Ville</p>
                  <p className="font-medium">{selectedOrder.guestCity || "—"}</p>
                </div>
                <div className="bg-ivory dark:bg-black-900 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">Paiement</p>
                  <p className="font-medium">{selectedOrder.paymentMethod === "CASH_ON_DELIVERY" ? "Paiement à la livraison" : selectedOrder.paymentMethod}</p>
                </div>
                <div className="col-span-2 bg-ivory dark:bg-black-900 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">Adresse</p>
                  <p className="font-medium">{selectedOrder.guestAddress || "—"}</p>
                </div>
                <div className="bg-ivory dark:bg-black-900 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">Date</p>
                  <p className="font-medium">{new Date(selectedOrder.createdAt).toLocaleDateString("fr-FR")}</p>
                </div>
              </div>

              <div className="bg-ivory dark:bg-black-900 rounded-lg p-3">
                <p className="text-xs text-muted-foreground mb-2">Articles</p>
                <div className="space-y-2">
                  {(selectedOrder.items || []).map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>{item.productName} × {item.quantity}</span>
                      <span className="font-medium">{formatPrice(item.totalPrice)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-ivory dark:bg-black-900 rounded-lg p-3">
                <p className="text-xs text-muted-foreground">Total</p>
                <p className="font-display text-xl font-medium">{formatPrice(selectedOrder.total)}</p>
              </div>

              <div>
                <p className="text-sm font-medium mb-2">Changer le statut</p>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(statusConfig).map(([key, config]) => (
                    <button
                      key={key}
                      onClick={() => updateStatus(selectedOrder.id, key)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        selectedOrder.status === key
                          ? config.color + " ring-2 ring-offset-1 ring-gold"
                          : "bg-ivory dark:bg-black-900 hover:bg-beige dark:hover:bg-black-700"
                      }`}
                    >
                      <config.icon className="w-3 h-3 inline mr-1" />
                      {config.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="button-outline w-full mt-6"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
