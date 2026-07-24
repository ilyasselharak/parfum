"use client";

import { useState } from "react";
import { useCart } from "@/providers/cart-provider";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { useParams } from "next/navigation";
import type { Locale } from "@/i18n/navigation";
import { X, Minus, Plus, ShoppingBag, Trash2, ArrowRight, Truck, CheckCircle, Loader2 } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const t = useTranslations("cart");
  const tCheckout = useTranslations("checkout");
  const params = useParams();
  const locale = params.locale as Locale;
  const { cart, isCartOpen, setIsCartOpen, removeItem, updateQuantity, placeOrder } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [customerInfo, setCustomerInfo] = useState({ fullName: "", phone: "", city: "", address: "" });

  if (!isCartOpen) return null;

  const freeThreshold = 400;
  const remaining = freeThreshold - cart.subtotal;

  const handlePlaceOrder = async () => {
    if (!customerInfo.fullName.trim()) { toast.error(tCheckout("errors.fullNameRequired")); return; }
    if (!customerInfo.phone.trim()) { toast.error(tCheckout("errors.phoneRequired")); return; }
    if (!customerInfo.city.trim()) { toast.error(tCheckout("errors.cityRequired")); return; }
    if (!customerInfo.address.trim()) { toast.error(tCheckout("errors.addressRequired")); return; }

    setIsSubmitting(true);
    try {
      const num = await placeOrder({
        fullName: customerInfo.fullName,
        phone: customerInfo.phone,
        city: customerInfo.city,
        address: customerInfo.address,
      });
      setOrderNumber(num);
      setCustomerInfo({ fullName: "", phone: "", city: "", address: "" });
    } catch (err: any) {
      toast.error(err.message || "Erreur lors de la commande");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity" onClick={() => { setIsCartOpen(false); setShowCheckout(false); }} />
      <div className="fixed top-0 right-0 h-full w-full max-w-lg bg-white dark:bg-black-900 z-50 shadow-lg flex flex-col transition-transform">
        <div className="flex items-center justify-between p-6 border-b border-beige dark:border-black-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-gold" />
            </div>
            <div>
              <h2 className="font-display text-xl font-medium">{t("title")}</h2>
              <p className="text-sm text-muted-foreground">
                {cart.itemCount} {cart.itemCount === 1 ? t("item") : t("items")}
              </p>
            </div>
          </div>
          <button onClick={() => { setIsCartOpen(false); setShowCheckout(false); }} className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {cart.items.length === 0 && !showCheckout ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-20 h-20 rounded-full bg-ivory dark:bg-black-800 flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-display text-lg mb-2">{t("empty")}</h3>
              <p className="text-sm text-muted-foreground max-w-xs mb-6">{t("emptyDescription")}</p>
              <button onClick={() => setIsCartOpen(false)} className="button-gold">{t("continueShopping")}</button>
            </div>
          ) : showCheckout && orderNumber ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-20 h-20 rounded-full bg-emerald/10 flex items-center justify-center mb-4">
                <CheckCircle className="w-10 h-10 text-emerald" />
              </div>
              <h3 className="font-display text-xl mb-2">تم تأكيد الطلب!</h3>
              <p className="text-sm text-muted-foreground mb-2">رقم الطلب:</p>
              <p className="font-display text-2xl text-gold font-medium mb-6">{orderNumber}</p>
              <p className="text-sm text-muted-foreground mb-6">سنتصل بك قريباً لتأكيد طلبك.</p>
              <button onClick={() => { setIsCartOpen(false); setShowCheckout(false); setOrderNumber(null); }} className="button-gold">
                {t("continueShopping")}
              </button>
            </div>
          ) : showCheckout ? (
            <div className="space-y-4">
              <button onClick={() => setShowCheckout(false)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors">
                <ArrowRight className={`w-4 h-4 ${locale === "ar" ? "rotate-180" : ""}`} />
                العودة إلى السلة
              </button>
              <h3 className="font-display text-lg">{tCheckout("customerInfo")}</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">{tCheckout("fullName")} *</label>
                  <input type="text" value={customerInfo.fullName} onChange={(e) => setCustomerInfo({ ...customerInfo, fullName: e.target.value })}
                    placeholder={tCheckout("fullNamePlaceholder")}
                    className="w-full px-3 py-2 bg-ivory dark:bg-black-800 border border-beige dark:border-black-700 rounded-lg text-sm focus:outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">{tCheckout("phone")} *</label>
                  <input type="tel" value={customerInfo.phone} onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    placeholder={tCheckout("phonePlaceholder")} dir="ltr"
                    className="w-full px-3 py-2 bg-ivory dark:bg-black-800 border border-beige dark:border-black-700 rounded-lg text-sm focus:outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">{tCheckout("city")} *</label>
                  <input type="text" value={customerInfo.city} onChange={(e) => setCustomerInfo({ ...customerInfo, city: e.target.value })}
                    placeholder={tCheckout("cityPlaceholder")}
                    className="w-full px-3 py-2 bg-ivory dark:bg-black-800 border border-beige dark:border-black-700 rounded-lg text-sm focus:outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">{tCheckout("address")} *</label>
                  <textarea value={customerInfo.address} onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                    placeholder={tCheckout("addressPlaceholder")} rows={3}
                    className="w-full px-3 py-2 bg-ivory dark:bg-black-800 border border-beige dark:border-black-700 rounded-lg text-sm focus:outline-none focus:border-gold resize-none" />
                </div>
              </div>
              <button onClick={handlePlaceOrder} disabled={isSubmitting}
                className="button-gold w-full disabled:opacity-50">
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {tCheckout("processing")}
                  </span>
                ) : (
                  <>{tCheckout("placeOrder")} <ArrowRight className="w-4 h-4" /></>
                )}
              </button>
              <p className="text-xs text-muted-foreground text-center">{tCheckout("codNotice")}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.items.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 bg-ivory dark:bg-black-800 rounded-xl">
                  <div className="relative w-20 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-white">
                    <Image src={item.product.images[0]?.url || "/images/placeholder.jpg"} alt={item.product.name} fill className="object-cover" sizes="80px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm hover:text-gold transition-colors line-clamp-1">{item.product.name}</p>
                    {item.variant && <p className="text-xs text-muted-foreground mt-0.5">{item.variant.name}</p>}
                    <p className="font-medium text-gold mt-1">{formatPrice(item.price)}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 rounded-lg bg-white dark:bg-black-700 flex items-center justify-center hover:bg-gold/20 transition-colors">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 rounded-lg bg-white dark:bg-black-700 flex items-center justify-center hover:bg-gold/20 transition-colors">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-muted-foreground hover:text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.items.length > 0 && !showCheckout && (
          <div className="border-t border-beige dark:border-black-700 p-6 space-y-4">
            {remaining > 0 ? (
              <div className="bg-ivory dark:bg-black-800 rounded-lg p-3">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">تبقى {formatPrice(remaining)} للتوصيل المجاني</span>
                  <Truck className="w-4 h-4 text-gold" />
                </div>
                <div className="h-1.5 bg-white dark:bg-black-700 rounded-full overflow-hidden">
                  <div className="h-full bg-gold rounded-full transition-all duration-500" style={{ width: `${Math.min((cart.subtotal / freeThreshold) * 100, 100)}%` }} />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 rounded-lg p-3">
                <Truck className="w-4 h-4" />
                <span>توصيل مجاني</span>
              </div>
            )}

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t("subtotal")}</span>
                <span>{formatPrice(cart.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t("shipping")}</span>
                <span className={cart.shipping === 0 ? "text-green-600" : ""}>{cart.shipping === 0 ? "مجاني" : formatPrice(cart.shipping)}</span>
              </div>
              {cart.discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>{t("discount")}</span>
                  <span>-{formatPrice(cart.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-medium pt-2 border-t border-beige dark:border-black-700">
                <span>{t("total")}</span>
                <span className="font-display text-xl">{formatPrice(cart.total)}</span>
              </div>
            </div>

            <button onClick={() => setShowCheckout(true)} className="button-gold w-full">
              إتمام الطلب
              <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => setIsCartOpen(false)} className="button-outline w-full text-sm">
              {t("continueShopping")}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
