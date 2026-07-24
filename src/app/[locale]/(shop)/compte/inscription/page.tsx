"use client";

import { useState } from "react";
import { useAuth } from "@/providers/auth-provider";
import { useRouter } from "@/i18n/navigation";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Eye, EyeOff, Lock, Mail, User, Phone, ArrowRight, ArrowLeft } from "lucide-react";
import { useParams } from "next/navigation";
import type { Locale } from "@/i18n/navigation";
import { isRTL } from "@/lib/utils";
import { toast } from "sonner";

export default function RegisterPage() {
  const t = useTranslations();
  const { register } = useAuth();
  const router = useRouter();
  const params = useParams();
  const locale = params.locale as Locale;
  const isRtl = isRTL(locale);
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error(locale === "ar" ? "كلمات المرور غير متطابقة" : "كلمات المرور غير متطابقة");
      return;
    }

    setIsLoading(true);
    const result = await register({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
    });
    setIsLoading(false);

    if (result.success) {
      toast.success(locale === "ar" ? "تم إنشاء الحساب بنجاح!" : "تم إنشاء الحساب بنجاح!");
      router.push("/");
    } else {
      toast.error(result.error || (locale === "ar" ? "فشل إنشاء الحساب" : "فشل إنشاء الحساب"));
    }
  };

  const inputClass = "w-full pl-10 pr-4 py-3 bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold";

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8 text-gold" />
          </div>
          <h1 className="font-display text-2xl md:text-3xl mb-2">
            {locale === "ar" ? "إنشاء حساب" : "إنشاء حساب"}
          </h1>
          <p className="text-muted-foreground text-sm">
            {locale === "ar" 
              ? "انضم إلينا واستمتع بتجربة تسوق فاخرة." 
              : "انضم إلينا واستمتع بتجربة تسوق فاخرة."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-sm font-medium mb-1.5 block">
              {locale === "ar" ? "الاسم الكامل" : "الاسم الكامل"} *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className={inputClass}
                placeholder={locale === "ar" ? "أحمد بنعلي" : "أحمد بنعلي"}
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">
              {locale === "ar" ? "البريد الإلكتروني" : "البريد الإلكتروني"} *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className={inputClass}
                placeholder="بريدك@email.com"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">
              {locale === "ar" ? "رقم الهاتف" : "رقم الهاتف"} *
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className={inputClass}
                placeholder="06 12 34 56 78"
                dir="ltr"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">
              {locale === "ar" ? "كلمة المرور" : "كلمة المرور"} *
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                minLength={6}
                className={`${inputClass} pr-12`}
                placeholder="••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {locale === "ar" ? "6 أحرف على الأقل" : "6 أحرف على الأقل"}
            </p>
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">
              {locale === "ar" ? "تأكيد كلمة المرور" : "تأكيد كلمة المرور"} *
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type={showPassword ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                required
                className={inputClass}
                placeholder="••••••"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <input type="checkbox" required className="w-4 h-4 rounded" />
            <span>
              {locale === "ar" 
                ? "أوافق على " 
                : "أوافق على "}
              <Link href="/conditions" className="text-gold hover:underline">
                {locale === "ar" ? "الشروط والأحكام" : "الشروط والأحكام"}
              </Link>
            </span>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="button-gold w-full disabled:opacity-50"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                {locale === "ar" ? "جاري..." : "جاري..."}
              </span>
            ) : (
              <>
                {locale === "ar" ? "إنشاء الحساب" : "إنشاء الحساب"}
                <Arrow className="w-4 h-4" />
              </>
            )}
          </button>

          <div className="bg-ivory dark:bg-black-800 rounded-xl p-4 text-center">
            <p className="text-sm text-muted-foreground">
              {locale === "ar" ? "لديك حساب بالفعل؟" : "لديك حساب بالفعل؟"}{" "}
              <Link href="/compte/connexion" className="text-gold font-medium hover:underline">
                {locale === "ar" ? "سجل دخولك" : "سجل دخولك"}
              </Link>
            </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
