"use client";

import { useState, useEffect } from "react";
import { Link } from "@/i18n/navigation";
import { getProducts, deleteProduct } from "@/lib/api";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";
import {
  Plus, Search, Edit, Trash2, Eye, ArrowUpDown, Filter, X
} from "lucide-react";
import Image from "next/image";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [sortField, setSortField] = useState<"name" | "price" | "stock">("name");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    getProducts({ limit: 100 })
      .then((res: any) => setProducts(res.data?.products || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = products
    .filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand?.name?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = filterStatus === "all" ? true :
        filterStatus === "active" ? (p.status as string) === "ACTIVE" :
        filterStatus === "out" ? (p.status as string) === "OUT_OF_STOCK" :
        filterStatus === "draft" ? (p.status as string) === "DRAFT" : true;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      let cmp = 0;
      if (sortField === "name") cmp = a.name.localeCompare(b.name);
      else if (sortField === "price") cmp = a.basePrice - b.basePrice;
      else if (sortField === "stock") cmp = a.quantity - b.quantity;
      return sortDir === "asc" ? cmp : -cmp;
    });

  const getStatusLabel = (status: string) => {
    const labels: Record<string, { label: string; color: string }> = {
      ACTIVE: { label: "Actif", color: "px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs" },
      OUT_OF_STOCK: { label: "Rupture", color: "px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs" },
      DRAFT: { label: "Brouillon", color: "px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs" },
      ARCHIVED: { label: "Archivé", color: "px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs" },
      DISCONTINUED: { label: "Retiré", color: "px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs" },
    };
    const s = labels[status] || { label: status, color: "px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs" };
    return <span className={s.color}>{s.label}</span>;
  };

  const handleDelete = async (id: string) => {
    const token = localStorage.getItem("auth_token");
    if (!token) { toast.error("Vous devez être connecté"); return; }
    try {
      await deleteProduct(id, token);
      setProducts(products.filter((p) => p.id !== id));
      setDeleteId(null);
      toast.success("Produit supprimé");
    } catch (err: any) {
      toast.error(err.message || "Erreur lors de la suppression");
    }
  };

  const toggleSort = (field: "name" | "price" | "stock") => {
    if (sortField === field) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDir("asc"); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl">Produits</h1>
        <Link href="/admin/produits/ajouter">
          <button className="button-gold flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Ajouter un produit
          </button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher un produit ou marque..."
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
            <option value="active">Actif</option>
            <option value="out">Rupture de stock</option>
            <option value="draft">Brouillon</option>
          </select>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">{filtered.length} produit(s)</p>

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
                  <th className="text-left py-3 px-4 font-medium">Image</th>
                  <th className="text-left py-3 px-4 font-medium cursor-pointer hover:text-gold" onClick={() => toggleSort("name")}>
                    <span className="flex items-center gap-1">Nom <ArrowUpDown className="w-3 h-3" /></span>
                  </th>
                  <th className="text-left py-3 px-4 font-medium">Marque</th>
                  <th className="text-left py-3 px-4 font-medium cursor-pointer hover:text-gold" onClick={() => toggleSort("price")}>
                    <span className="flex items-center gap-1">Prix <ArrowUpDown className="w-3 h-3" /></span>
                  </th>
                  <th className="text-left py-3 px-4 font-medium cursor-pointer hover:text-gold" onClick={() => toggleSort("stock")}>
                    <span className="flex items-center gap-1">Stock <ArrowUpDown className="w-3 h-3" /></span>
                  </th>
                  <th className="text-left py-3 px-4 font-medium">Statut</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((product) => (
                  <tr key={product.id} className="border-b border-beige/50 dark:border-black-700 hover:bg-ivory/50 dark:hover:bg-black-700/50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-ivory">
                        <Image
                          src={product.images[0]?.url || "/images/placeholder.jpg"}
                          alt={product.name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                    </td>
                    <td className="py-3 px-4 font-medium">{product.name}</td>
                    <td className="py-3 px-4">{product.brand?.name}</td>
                    <td className="py-3 px-4">
                      <div className="flex flex-col">
                        <span>{formatPrice(product.basePrice)}</span>
                        {product.compareAtPrice && (
                          <span className="text-xs text-muted-foreground line-through">{formatPrice(product.compareAtPrice)}</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={product.quantity < 5 ? "text-red-500" : product.quantity < 10 ? "text-amber-500" : "text-green-600"}>
                        {product.quantity}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {getStatusLabel(product.status)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <Link href={`/produit/${product.slug}`} target="_blank">
                          <button className="p-1.5 hover:bg-ivory dark:hover:bg-black-700 rounded-lg text-muted-foreground hover:text-foreground" title="Voir">
                            <Eye className="w-4 h-4" />
                          </button>
                        </Link>
                        <Link href={`/admin/produits/${product.id}/modifier`}>
                          <button className="p-1.5 hover:bg-ivory dark:hover:bg-black-700 rounded-lg text-muted-foreground hover:text-gold" title="Modifier">
                            <Edit className="w-4 h-4" />
                          </button>
                        </Link>
                        <button
                          onClick={() => setDeleteId(product.id)}
                          className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-muted-foreground hover:text-red-500"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white dark:bg-black-800 rounded-xl p-6 max-w-sm w-full mx-4 shadow-luxury-lg">
            <h3 className="font-display text-lg mb-2">Confirmer la suppression</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Êtes-vous sûr de vouloir supprimer ce produit ? Cette action est irréversible.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => handleDelete(deleteId)}
                className="flex-1 button-gold bg-red-600 hover:bg-red-700"
              >
                Supprimer
              </button>
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 button-outline"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
