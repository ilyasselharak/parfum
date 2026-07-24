"use client";

import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { AdminHeader } from "@/components/admin/admin-header";
import { useAuth } from "@/providers/auth-provider";
import { useParams, useRouter } from "next/navigation";
import type { Locale } from "@/i18n/navigation";
import { useEffect } from "react";
import { Lock } from "lucide-react";
import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const params = useParams();
  const router = useRouter();
  const locale = params.locale as Locale;
  const isRtl = locale === "ar";
  const { user, isLoading, isAdmin } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAdmin) {
      router.push(`/${locale}/compte/connexion`);
    }
  }, [isLoading, isAdmin, router, locale]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory dark:bg-black-900">
        <div className="w-8 h-8 border-2 border-gold/20 border-t-gold rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory dark:bg-black-900 px-4">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-gold" />
          </div>
          <h1 className="font-display text-xl mb-2">
            {locale === "ar" ? "وصول محظور" : "Accès restreint"}
          </h1>
          <p className="text-muted-foreground text-sm mb-6">
            {locale === "ar" 
              ? "يجب تسجيل الدخول كمسؤول للوصول إلى هذه الصفحة." 
              : "Vous devez être connecté en tant qu'administrateur pour accéder à cette page."}
          </p>
          <Link href={`/${locale}/compte/connexion`} className="button-gold inline-flex">
            {locale === "ar" ? "تسجيل الدخول" : "Se connecter"}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory dark:bg-black-900">
      <AdminSidebar />
      <div
        className="lg:ml-64 transition-all duration-300"
        style={{ [isRtl ? "marginRight" : "marginLeft"]: "16rem", [isRtl ? "marginLeft" : "marginRight"]: 0 }}
      >
        <AdminHeader />
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
