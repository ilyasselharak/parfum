"use client";

import { useState, useEffect } from "react";
import { Link } from "@/i18n/navigation";
import { getCollections, createCollection, updateCollection, deleteCollection } from "@/lib/api";
import type { Collection } from "@/types";
import { toast } from "sonner";
import { Plus, Search, Edit, Trash2, X, Layers } from "lucide-react";

export default function AdminCollectionsPage() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [editing, setEditing] = useState<Collection | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    id: "",
    slug: "",
    name: "",
    nameAr: "",
    subtitle: "",
    subtitleAr: "",
    description: "",
    descriptionAr: "",
    image: "",
    bannerImage: "",
    sortOrder: 0,
    isActive: true,
    isFeatured: false,
  });

  const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;

  const load = () => {
    setLoading(true);
    getCollections()
      .then((res: any) => setCollections(res.data || []))
      .catch(() => setCollections([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const filtered = collections.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (c.description || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  const resetForm = () => {
    setFormData({ id: "", slug: "", name: "", nameAr: "", subtitle: "", subtitleAr: "", description: "", descriptionAr: "", image: "", bannerImage: "", sortOrder: 0, isActive: true, isFeatured: false });
  };

  const handleSave = async () => {
    if (!formData.name.trim()) { toast.error("Le nom est obligatoire"); return; }
    if (!token) { toast.error("Vous devez être connecté"); return; }

    try {
      const payload = {
        slug: formData.slug || formData.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
        name: formData.name,
        nameAr: formData.nameAr || null,
        subtitle: formData.subtitle || null,
        subtitleAr: formData.subtitleAr || null,
        description: formData.description || null,
        descriptionAr: formData.descriptionAr || null,
        image: formData.image || null,
        bannerImage: formData.bannerImage || null,
        sortOrder: formData.sortOrder,
        isActive: formData.isActive,
        isFeatured: formData.isFeatured,
      };

      if (editing) {
        await updateCollection(editing.id, payload, token);
        toast.success("Collection mise à jour");
      } else {
        await createCollection(payload, token);
        toast.success("Collection créée");
      }

      setIsAdding(false);
      setEditing(null);
      resetForm();
      load();
    } catch (err: any) {
      toast.error(err.message || "Erreur");
    }
  };

  const handleDelete = async (id: string) => {
    if (!token) { toast.error("Vous devez être connecté"); return; }
    try {
      await deleteCollection(id, token);
      toast.success("Collection supprimée");
      setDeleteId(null);
      load();
    } catch (err: any) {
      toast.error(err.message || "Erreur");
    }
  };

  const openEdit = (c: Collection) => {
    setEditing(c);
    setFormData({
      id: c.id,
      slug: c.slug,
      name: c.name,
      nameAr: c.nameAr || "",
      subtitle: c.subtitle || "",
      subtitleAr: c.subtitleAr || "",
      description: c.description || "",
      descriptionAr: c.descriptionAr || "",
      image: c.image || "",
      bannerImage: c.bannerImage || "",
      sortOrder: c.sortOrder || 0,
      isActive: c.isActive ?? true,
      isFeatured: c.isFeatured || false,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl">Collections</h1>
        <button onClick={() => { setIsAdding(true); resetForm(); }} className="button-gold flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Ajouter une collection
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Rechercher une collection..."
          className="w-full pl-9 pr-4 py-2 bg-white dark:bg-black-800 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold"
        />
      </div>

      <p className="text-sm text-muted-foreground">{filtered.length} collection(s)</p>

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
                  <th className="text-left py-3 px-4 font-medium">Produits</th>
                  <th className="text-left py-3 px-4 font-medium">Actif</th>
                  <th className="text-left py-3 px-4 font-medium">Ordre</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id} className="border-b border-beige/50 dark:border-black-700 hover:bg-ivory/50 dark:hover:bg-black-700/50 transition-colors">
                    <td className="py-3 px-4 font-medium">{c.name}</td>
                    <td className="py-3 px-4 text-muted-foreground">{c.slug}</td>
                    <td className="py-3 px-4">{c.productCount ?? 0}</td>
                    <td className="py-3 px-4">
                      <span className={c.isActive !== false ? "text-green-600 font-medium" : "text-muted-foreground"}>
                        {c.isActive !== false ? "Oui" : "Non"}
                      </span>
                    </td>
                    <td className="py-3 px-4">{c.sortOrder ?? 0}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <button onClick={() => openEdit(c)} className="p-1.5 hover:bg-ivory dark:hover:bg-black-700 rounded-lg text-muted-foreground hover:text-gold" title="Modifier">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => setDeleteId(c.id)} className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-muted-foreground hover:text-red-500" title="Supprimer">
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
      {(isAdding || editing) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white dark:bg-black-800 rounded-xl p-6 max-w-lg w-full shadow-luxury-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-gold" />
                <h3 className="font-display text-lg">{editing ? "Modifier la collection" : "Ajouter une collection"}</h3>
              </div>
              <button onClick={() => { setIsAdding(false); setEditing(null); }}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Nom *</label>
                <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-ivory dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold"
                  placeholder="Ex: Parfums de Niche" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Nom (Arabe)</label>
                <input type="text" value={formData.nameAr} onChange={(e) => setFormData({ ...formData, nameAr: e.target.value })}
                  className="w-full px-3 py-2 bg-ivory dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold"
                  placeholder="عطور نيش" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Slug</label>
                <input type="text" value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full px-3 py-2 bg-ivory dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold"
                  placeholder="parfums-de-niche" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Sous-titre</label>
                  <input type="text" value={formData.subtitle} onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                    className="w-full px-3 py-2 bg-ivory dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Sous-titre (Arabe)</label>
                  <input type="text" value={formData.subtitleAr} onChange={(e) => setFormData({ ...formData, subtitleAr: e.target.value })}
                    className="w-full px-3 py-2 bg-ivory dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Description</label>
                <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 bg-ivory dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold min-h-[80px]"
                  placeholder="Description de la collection..." />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Description (Arabe)</label>
                <textarea value={formData.descriptionAr} onChange={(e) => setFormData({ ...formData, descriptionAr: e.target.value })}
                  className="w-full px-3 py-2 bg-ivory dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold min-h-[80px]" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Image URL</label>
                <input type="text" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-3 py-2 bg-ivory dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold"
                  placeholder="https://..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Ordre d'affichage</label>
                  <input type="number" value={formData.sortOrder} onChange={(e) => setFormData({ ...formData, sortOrder: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 bg-ivory dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold" />
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="isActive" checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="w-4 h-4 rounded border-beige" />
                  <label htmlFor="isActive" className="text-sm">Active</label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="isFeatured" checked={formData.isFeatured}
                    onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                    className="w-4 h-4 rounded border-beige" />
                  <label htmlFor="isFeatured" className="text-sm">En vedette</label>
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={handleSave} className="flex-1 button-gold">
                {editing ? "Enregistrer" : "Ajouter"}
              </button>
              <button onClick={() => { setIsAdding(false); setEditing(null); }} className="flex-1 button-outline">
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
            <p className="text-sm text-muted-foreground mb-4">Supprimer cette collection ?</p>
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
