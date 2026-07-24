"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useRouter } from "@/i18n/navigation";
import { getProduct, updateProduct, getBrands } from "@/lib/api";
import type { Product, Brand } from "@/types";
import { GENDERS, CONCENTRATIONS } from "@/lib/constants";
import { toast } from "sonner";
import { ArrowLeft, Plus, X } from "lucide-react";
import { Link } from "@/i18n/navigation";

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [brandsLoading, setBrandsLoading] = useState(true);
  const [variants, setVariants] = useState<{ name: string; price: string; quantity: string }[]>([{ name: "", price: "", quantity: "" }]);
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
    isNew: false,
    isFeatured: false,
    isLimited: false,
  });

  useEffect(() => {
    setLoading(true);
    getProduct(productId)
      .then((res: any) => {
        const p = res.data;
        setProduct(p);
        setFormData({
          name: p.name || "",
          slug: p.slug || "",
          description: p.description || "",
          shortDescription: p.shortDescription || "",
          brandId: p.brandId || "",
          gender: p.gender || "UNISEX",
          concentration: p.concentration || "EDP",
          basePrice: p.basePrice ? String(p.basePrice) : "",
          compareAtPrice: p.compareAtPrice ? String(p.compareAtPrice) : "",
          quantity: p.quantity ? String(p.quantity) : "",
          status: p.status || "ACTIVE",
          isBestseller: p.isBestseller || false,
          isNew: p.isNew || false,
          isFeatured: p.isFeatured || false,
          isLimited: p.isLimited || false,
        });
        setVariants(
          p.variants?.map((v: any) => ({ name: v.name, price: String(v.price), quantity: String(v.quantity) })) ||
          [{ name: "", price: "", quantity: "" }]
        );
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
    getBrands()
      .then((res: any) => setBrands(res.data?.brands || []))
      .catch(() => {})
      .finally(() => setBrandsLoading(false));
  }, [productId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="space-y-6">
        <h1 className="font-display text-2xl">Produit non trouvé</h1>
        <Link href="/admin/produits">
          <button className="button-gold">Retour aux produits</button>
        </Link>
      </div>
    );
  }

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
        name: formData.name,
        slug: formData.slug || undefined,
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

      await updateProduct(productId, payload, token);
      toast.success("Produit modifié avec succès !");
      router.push("/admin/produits");
    } catch (err: any) {
      toast.error(err.message || "Erreur lors de la modification du produit");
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
        <h1 className="font-display text-2xl">Modifier : {product.name}</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 p-6 space-y-4">
          <h2 className="font-medium text-lg">Informations de base</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Nom du produit *</label>
              <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Slug</label>
              <input type="text" value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} className={inputClass} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Description courte</label>
            <input type="text" value={formData.shortDescription} onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Description complète</label>
            <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={4} className={inputClass} />
          </div>
        </div>

        <div className="bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 p-6 space-y-4">
          <h2 className="font-medium text-lg">Marque & Catégorie</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>Marque *</label>
              <select value={formData.brandId} onChange={(e) => setFormData({ ...formData, brandId: e.target.value })} className={inputClass} disabled={brandsLoading}>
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
              <input type="number" value={formData.basePrice} onChange={(e) => setFormData({ ...formData, basePrice: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Prix barré (MAD)</label>
              <input type="number" value={formData.compareAtPrice} onChange={(e) => setFormData({ ...formData, compareAtPrice: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Stock initial *</label>
              <input type="number" value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: e.target.value })} className={inputClass} />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-medium text-lg">Variants (tailles)</h2>
            <button type="button" onClick={addVariant} className="text-sm text-gold hover:text-gold-400 flex items-center gap-1">
              <Plus className="w-4 h-4" /> Ajouter
            </button>
          </div>
          {variants.map((variant, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
              <div className="md:col-span-2">
                <label className="text-xs text-muted-foreground mb-1 block">Nom</label>
                <input type="text" value={variant.name} onChange={(e) => updateVariant(index, "name", e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Prix</label>
                <input type="number" value={variant.price} onChange={(e) => updateVariant(index, "price", e.target.value)} className={inputClass} />
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="text-xs text-muted-foreground mb-1 block">Stock</label>
                  <input type="number" value={variant.quantity} onChange={(e) => updateVariant(index, "quantity", e.target.value)} className={inputClass} />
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
            {[
              { id: "isNew", label: "Nouveauté", checked: formData.isNew },
              { id: "isBestseller", label: "Top vente", checked: formData.isBestseller },
              { id: "isFeatured", label: "En vedette", checked: formData.isFeatured },
              { id: "isLimited", label: "Édition limitée", checked: formData.isLimited },
            ].map((tag) => (
              <div key={tag.id} className="flex items-center gap-2">
                <input type="checkbox" id={tag.id} checked={tag.checked} onChange={(e) => setFormData({ ...formData, [tag.id]: e.target.checked })} className="w-4 h-4 rounded" />
                <label htmlFor={tag.id} className="text-sm">{tag.label}</label>
              </div>
            ))}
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

        <div className="flex gap-4 sticky bottom-6 bg-ivory/80 dark:bg-black-900/80 backdrop-blur-sm p-4 rounded-xl border border-beige dark:border-black-700">
          <button type="submit" disabled={isSubmitting} className="button-gold disabled:opacity-50">
            {isSubmitting ? "Enregistrement..." : "Enregistrer les modifications"}
          </button>
          <Link href="/admin/produits">
            <button type="button" className="button-outline">Annuler</button>
          </Link>
        </div>
      </form>
    </div>
  );
}
