"use client";

import { useState, useEffect } from "react";
import { Link } from "@/i18n/navigation";
import { getBrands, createBrand, updateBrand, deleteBrand } from "@/lib/api";
import type { Brand } from "@/types";
import { toast } from "sonner";
import {
  Plus, Search, Edit, Trash2, X
} from "lucide-react";

export default function AdminBrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<{ id: string; name: string; slug: string; country: string; isFeatured: boolean }>({ id: "", name: "", slug: "", country: "", isFeatured: false });

  const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;

  const loadBrands = () => {
    setLoading(true);
    getBrands()
      .then((res: any) => setBrands(res.data?.brands || []))
      .catch(() => setBrands([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadBrands();
  }, []);

  const filtered = brands.filter((b) =>
    b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (b.country || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSave = async () => {
    if (!formData.name.trim()) { toast.error("Le nom est obligatoire"); return; }
    if (!token) { toast.error("Vous devez être connecté"); return; }

    try {
      const payload = {
        name: formData.name,
        slug: formData.slug || formData.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
        country: formData.country,
        isFeatured: formData.isFeatured,
      };

      if (editingBrand) {
        await updateBrand(editingBrand.id, payload, token);
        toast.success("Marque mise à jour");
      } else {
        await createBrand(payload, token);
        toast.success("Marque créée");
      }

      setIsAdding(false);
      setEditingBrand(null);
      setFormData({ id: "", name: "", slug: "", country: "", isFeatured: false });
      loadBrands();
    } catch (err: any) {
      toast.error(err.message || "Erreur");
    }
  };

  const handleDelete = async (id: string) => {
    if (!token) { toast.error("Vous devez être connecté"); return; }
    try {
      await deleteBrand(id, token);
      toast.success("Marque supprimée");
      setDeleteId(null);
      loadBrands();
    } catch (err: any) {
      toast.error(err.message || "Erreur");
    }
  };

  const openEdit = (brand: Brand) => {
    setEditingBrand(brand);
    setFormData({
      id: brand.id,
      name: brand.name,
      slug: brand.slug,
      country: brand.country || "",
      isFeatured: brand.isFeatured,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl">Marques</h1>
        <button onClick={() => { setIsAdding(true); setFormData({ id: "", name: "", slug: "", country: "", isFeatured: false }); }} className="button-gold flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Ajouter une marque
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Rechercher une marque..."
          className="w-full pl-9 pr-4 py-2 bg-white dark:bg-black-800 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold"
        />
      </div>

      <p className="text-sm text-muted-foreground">{filtered.length} marque(s)</p>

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
                  <th className="text-left py-3 px-4 font-medium">Nom</th>
                  <th className="text-left py-3 px-4 font-medium">Slug</th>
                  <th className="text-left py-3 px-4 font-medium">Pays</th>
                  <th className="text-left py-3 px-4 font-medium">En vedette</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((brand) => (
                  <tr key={brand.id} className="border-b border-beige/50 dark:border-black-700 hover:bg-ivory/50 dark:hover:bg-black-700/50 transition-colors">
                    <td className="py-3 px-4 font-medium">{brand.name}</td>
                    <td className="py-3 px-4 text-muted-foreground">{brand.slug}</td>
                    <td className="py-3 px-4">{brand.country}</td>
                    <td className="py-3 px-4">
                      <span className={brand.isFeatured ? "text-green-600 font-medium" : "text-muted-foreground"}>
                        {brand.isFeatured ? "Oui" : "Non"}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <button onClick={() => openEdit(brand)} className="p-1.5 hover:bg-ivory dark:hover:bg-black-700 rounded-lg text-muted-foreground hover:text-gold" title="Modifier">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => setDeleteId(brand.id)} className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-muted-foreground hover:text-red-500" title="Supprimer">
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

      {/* Add/Edit Modal */}
      {(isAdding || editingBrand) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white dark:bg-black-800 rounded-xl p-6 max-w-lg w-full shadow-luxury-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg">{editingBrand ? "Modifier la marque" : "Ajouter une marque"}</h3>
              <button onClick={() => { setIsAdding(false); setEditingBrand(null); }}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Nom *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-ivory dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold"
                  placeholder="Ex: Dior"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Slug</label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full px-3 py-2 bg-ivory dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold"
                  placeholder="Ex: dior"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Pays</label>
                <input
                  type="text"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full px-3 py-2 bg-ivory dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold"
                  placeholder="Ex: France"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isFeatured"
                  checked={formData.isFeatured}
                  onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                  className="w-4 h-4 rounded border-beige"
                />
                <label htmlFor="isFeatured" className="text-sm">Marque en vedette</label>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={handleSave} className="flex-1 button-gold">
                {editingBrand ? "Enregistrer" : "Ajouter"}
              </button>
              <button onClick={() => { setIsAdding(false); setEditingBrand(null); }} className="flex-1 button-outline">
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white dark:bg-black-800 rounded-xl p-6 max-w-sm w-full mx-4 shadow-luxury-lg">
            <h3 className="font-display text-lg mb-2">Confirmer la suppression</h3>
            <p className="text-sm text-muted-foreground mb-4">Supprimer cette marque ?</p>
            <div className="flex gap-3">
              <button onClick={() => handleDelete(deleteId)} className="flex-1 button-gold bg-red-600 hover:bg-red-700">Supprimer</button>
              <button onClick={() => setDeleteId(null)} className="flex-1 button-outline">Annuler</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
