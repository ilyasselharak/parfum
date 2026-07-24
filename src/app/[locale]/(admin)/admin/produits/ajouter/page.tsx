"use client";

import { useState, useEffect } from "react";
import type { Brand } from "@/types";
import { useRouter } from "@/i18n/navigation";
import { GENDERS, CONCENTRATIONS } from "@/lib/constants";
import { createProduct, getBrands } from "@/lib/api";
import { toast } from "sonner";
import { ArrowLeft, Plus, X, Upload } from "lucide-react";
import { Link } from "@/i18n/navigation";

export default function AddProductPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [brandsLoading, setBrandsLoading] = useState(true);
  const [variants, setVariants] = useState([{ name: "", price: "", quantity: "" }]);
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    shortDescription: "",
    brandId: "",
    gender: "UNISEX" as const,
    concentration: "EDP" as const,
    basePrice: "",
    compareAtPrice: "",
    quantity: "",
    status: "ACTIVE" as const,
    isBestseller: false,
    isNew: true,
    isFeatured: false,
    isLimited: false,
  });

  useEffect(() => {
    setBrandsLoading(true);
    getBrands()
      .then((res: any) => setBrands(res.data?.brands || []))
      .catch(() => toast.error("Impossible de charger les marques"))
      .finally(() => setBrandsLoading(false));
  }, []);

  const addVariant = () => setVariants([...variants, { name: "", price: "", quantity: "" }]);
  const removeVariant = (index: number) => setVariants(variants.filter((_, i) => i !== index));
  const updateVariant = (index: number, field: string, value: string) => {
    const newVariants = [...variants];
    newVariants[index] = { ...newVariants[index], [field]: value };
    setVariants(newVariants);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) { toast.error("Le nom est obligatoire"); return; }
    if (!formData.basePrice.trim()) { toast.error("Le prix est obligatoire"); return; }
    if (!formData.brandId) { toast.error("La marque est obligatoire"); return; }

    const token = localStorage.getItem("auth_token");
    if (!token) { toast.error("Vous devez être connecté en tant qu'admin"); return; }

    setIsSubmitting(true);
    try {
      const payload = {
        slug: formData.slug || formData.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
        sku: `SKU-${Date.now().toString(36).toUpperCase()}`,
        name: formData.name,
        description: formData.description,
        shortDescription: formData.shortDescription,
        brandId: formData.brandId,
        gender: formData.gender,
        concentration: formData.concentration,
        status: formData.status,
        basePrice: Number(formData.basePrice),
        compareAtPrice: formData.compareAtPrice ? Number(formData.compareAtPrice) : undefined,
        quantity: Number(formData.quantity) || 0,
        isBestseller: formData.isBestseller,
        isNew: formData.isNew,
        isFeatured: formData.isFeatured,
        isLimited: formData.isLimited,
        variants: variants
          .filter((v) => v.name.trim() && v.price.trim())
          .map((v) => ({
            name: v.name,
            price: Number(v.price),
            quantity: Number(v.quantity) || 0,
            isDefault: false,
          })),
      };

      await createProduct(payload, token);
      toast.success("Produit ajouté avec succès !");
      router.push("/admin/produits");
    } catch (err: any) {
      toast.error(err.message || "Erreur lors de la création du produit");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = "w-full px-3 py-2 bg-ivory dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold";
  const labelClass = "text-sm font-medium mb-1 block";

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-4">
        <Link href="/admin/produits">
          <button className="p-2 hover:bg-ivory dark:hover:bg-black-800 rounded-lg">
            <ArrowLeft className="w-5 h-5" />
          </button>
        </Link>
        <h1 className="font-display text-2xl">Ajouter un produit</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 p-6 space-y-4">
          <h2 className="font-medium text-lg">Informations de base</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Nom du produit *</label>
              <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputClass} placeholder="Ex: Sauvage Elixir" />
            </div>
            <div>
              <label className={labelClass}>Slug</label>
              <input type="text" value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} className={inputClass} placeholder="dior-sauvage-elixir" />
            </div>
          </div>
          <div>
            <label className={labelClass}>Description courte</label>
            <input type="text" value={formData.shortDescription} onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })} className={inputClass} placeholder="Une ligne accrocheuse..." />
          </div>
          <div>
            <label className={labelClass}>Description complète</label>
            <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={4} className={inputClass} placeholder="Description détaillée du produit..." />
          </div>
        </div>

        <div className="bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 p-6 space-y-4">
          <h2 className="font-medium text-lg">Marque & Catégorie</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>Marque *</label>
              <select 
                value={formData.brandId} 
                onChange={(e) => setFormData({ ...formData, brandId: e.target.value })} 
                className={inputClass}
                disabled={brandsLoading}
              >
                <option value="">{brandsLoading ? "Chargement..." : "Choisir une marque"}</option>
                {brands.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Genre</label>
              <select value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })} className={inputClass}>
                {Object.entries(GENDERS).map(([key, val]) => (
                  <option key={key} value={key}>{val.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Concentration</label>
              <select value={formData.concentration} onChange={(e) => setFormData({ ...formData, concentration: e.target.value as any })} className={inputClass}>
                {Object.entries(CONCENTRATIONS).map(([key, val]) => (
                  <option key={key} value={key}>{val.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 p-6 space-y-4">
          <h2 className="font-medium text-lg">Prix & Stock</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>Prix de vente (MAD) *</label>
              <input type="number" value={formData.basePrice} onChange={(e) => setFormData({ ...formData, basePrice: e.target.value })} className={inputClass} placeholder="1299" />
            </div>
            <div>
              <label className={labelClass}>Prix barré (MAD)</label>
              <input type="number" value={formData.compareAtPrice} onChange={(e) => setFormData({ ...formData, compareAtPrice: e.target.value })} className={inputClass} placeholder="1599" />
            </div>
            <div>
              <label className={labelClass}>Stock initial *</label>
              <input type="number" value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: e.target.value })} className={inputClass} placeholder="15" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-medium text-lg">Variants (tailles)</h2>
            <button type="button" onClick={addVariant} className="text-sm text-gold hover:text-gold-400 flex items-center gap-1">
              <Plus className="w-4 h-4" /> Ajouter un variant
            </button>
          </div>
          {variants.map((variant, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
              <div className="md:col-span-2">
                <label className="text-xs text-muted-foreground mb-1 block">Nom (ex: 50ml, 100ml)</label>
                <input type="text" value={variant.name} onChange={(e) => updateVariant(index, "name", e.target.value)} className={inputClass} placeholder="50ml" />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Prix (MAD)</label>
                <input type="number" value={variant.price} onChange={(e) => updateVariant(index, "price", e.target.value)} className={inputClass} placeholder="1299" />
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="text-xs text-muted-foreground mb-1 block">Stock</label>
                  <input type="number" value={variant.quantity} onChange={(e) => updateVariant(index, "quantity", e.target.value)} className={inputClass} placeholder="10" />
                </div>
                {variants.length > 1 && (
                  <button type="button" onClick={() => removeVariant(index)} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-red-500">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 p-6 space-y-4">
          <h2 className="font-medium text-lg">Statut & Tags</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <input type="checkbox" id="isNew" checked={formData.isNew} onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })} className="w-4 h-4 rounded" />
              <label htmlFor="isNew" className="text-sm">Nouveauté</label>
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="isBestseller" checked={formData.isBestseller} onChange={(e) => setFormData({ ...formData, isBestseller: e.target.checked })} className="w-4 h-4 rounded" />
              <label htmlFor="isBestseller" className="text-sm">Top vente</label>
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="isFeatured" checked={formData.isFeatured} onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })} className="w-4 h-4 rounded" />
              <label htmlFor="isFeatured" className="text-sm">En vedette</label>
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="isLimited" checked={formData.isLimited} onChange={(e) => setFormData({ ...formData, isLimited: e.target.checked })} className="w-4 h-4 rounded" />
              <label htmlFor="isLimited" className="text-sm">Édition limitée</label>
            </div>
          </div>
          <div>
            <label className={labelClass}>Statut</label>
            <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as any })} className={inputClass}>
              <option value="ACTIVE">Actif</option>
              <option value="DRAFT">Brouillon</option>
              <option value="OUT_OF_STOCK">Rupture de stock</option>
            </select>
          </div>
        </div>

        <div className="bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 p-6 space-y-4">
          <h2 className="font-medium text-lg">Images</h2>
          <div className="border-2 border-dashed border-beige dark:border-black-700 rounded-xl p-8 text-center hover:border-gold transition-colors cursor-pointer">
            <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Glissez-déposez vos images ici</p>
            <p className="text-xs text-muted-foreground">ou cliquez pour parcourir</p>
          </div>
        </div>

        <div className="flex gap-4 sticky bottom-6 bg-ivory/80 dark:bg-black-900/80 backdrop-blur-sm p-4 rounded-xl border border-beige dark:border-black-700">
          <button type="submit" disabled={isSubmitting} className="button-gold disabled:opacity-50">
            {isSubmitting ? "Enregistrement..." : "Enregistrer le produit"}
          </button>
          <Link href="/admin/produits">
            <button type="button" className="button-outline">Annuler</button>
          </Link>
        </div>
      </form>
    </div>
  );
}
