"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Home, AlertTriangle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-6"
        >
          <AlertTriangle className="w-10 h-10 text-red-500" />
        </motion.div>
        <h1 className="font-display text-2xl md:text-3xl mb-2">حدث خطأ</h1>
        <p className="text-muted-foreground mb-8">
          عذراً، حدث خطأ تقني. تم إبلاغ فريقنا.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={reset}
            className="button-gold"
          >
            إعادة المحاولة
          </button>
          <Link href="/">
            <button className="button-outline">
              <Home className="w-4 h-4" />
              العودة إلى الرئيسية
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
