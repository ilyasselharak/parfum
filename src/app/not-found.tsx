"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Home, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="font-display text-8xl md:text-9xl text-gold/20 mb-4">404</div>
          <h1 className="font-display text-2xl md:text-3xl mb-4">الصفحة غير موجودة</h1>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            الصفحة التي تبحث عنها غير موجودة أو تم نقلها. 
            تصفح مجموعتنا أو عد إلى الصفحة الرئيسية.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/">
              <button className="button-gold">
                <Home className="w-4 h-4" />
                العودة إلى الرئيسية
              </button>
            </Link>
            <Link href="/produits">
              <button className="button-outline">
                <Search className="w-4 h-4" />
                استكشاف العطور
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
