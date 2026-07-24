"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/providers/auth-provider";
import { useRouter } from "@/i18n/navigation";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Eye, EyeOff, Lock, Mail, ArrowRight, ArrowLeft } from "lucide-react";
import { useParams } from "next/navigation";
import type { Locale } from "@/i18n/navigation";
import { isRTL } from "@/lib/utils";
import { toast } from "sonner";

export default function LoginPage() {
  const t = useTranslations();
  const { login } = useAuth();
  const router = useRouter();
  const params = useParams();
  const locale = params.locale as Locale;
  const isRtl = isRTL(locale);
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const result = await login(email, password);
    setIsLoading(false);

    if (result.success) {
      toast.success(locale === "ar" ? "تم تسجيل الدخول بنجاح!" : "تم تسجيل الدخول بنجاح!");
      const userRole = (result as any).user?.role;
      if (userRole === "ADMIN" || userRole === "SUPER_ADMIN") {
        router.push("/admin");
      } else {
        router.push("/");
      }
    } else {
      toast.error(result.error || (locale === "ar" ? "فشل تسجيل الدخول" : "فشل تسجيل الدخول"));
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-gold" />
          </div>
          <h1 className="font-display text-2xl md:text-3xl mb-2">
            {locale === "ar" ? "تسجيل الدخول" : "تسجيل الدخول"}
          </h1>
          <p className="text-muted-foreground text-sm">
            {locale === "ar" 
              ? "أهلاً بعودتك! سجل دخولك للمتابعة." 
              : "أهلاً بعودتك! سجل دخولك للمتابعة."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-sm font-medium mb-1.5 block">
              {locale === "ar" ? "البريد الإلكتروني" : "البريد الإلكتروني"}
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold"
                placeholder={locale === "ar" ? "your@email.com" : "your@email.com"}
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">
              {locale === "ar" ? "كلمة المرور" : "كلمة المرور"}
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full pl-10 pr-12 py-3 bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold"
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
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 rounded" />
              <span>{locale === "ar" ? "تذكرني" : "تذكرني"}</span>
            </label>
            <Link href="/compte/mot-de-passe-oublie" className="text-gold hover:underline">
              {locale === "ar" ? "نسيت كلمة المرور؟" : "نسيت كلمة المرور؟"}
            </Link>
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
                {locale === "ar" ? "تسجيل الدخول" : "تسجيل الدخول"}
                <Arrow className="w-4 h-4" />
              </>
            )}
          </button>

          <div className="bg-ivory dark:bg-black-800 rounded-xl p-4 text-center">
            <p className="text-sm text-muted-foreground">
              {locale === "ar" ? "ليس لديك حساب؟" : "ليس لديك حساب؟"}{" "}
              <Link href="/compte/inscription" className="text-gold font-medium hover:underline">
                {locale === "ar" ? "سجل الآن" : "سجل الآن"}
              </Link>
            </p>
          </div>
        </form>

        {/* Demo credentials hint */}
        <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-200 dark:border-amber-800">
          <p className="text-xs text-amber-800 dark:text-amber-400 font-medium mb-1">
            {locale === "ar" ? "بيانات اعتماد تجريبية للوحة التحكم:" : "بيانات اعتماد تجريبية للوحة التحكم:"}
          </p>
          <p className="text-xs text-muted-foreground">
            admin@maison-parfum-maroc.com / admin123
          </p>
        </div>
      </motion.div>
    </div>
  );
}
