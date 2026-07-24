import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-black">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1594035910387-fea4779426e9?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />

      <div className="relative z-10 container-luxury text-center text-white max-w-3xl">
        <p className="text-gold text-sm uppercase tracking-[0.3em] mb-6 font-medium">
          L'Art du Parfum
        </p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-normal leading-[0.95] tracking-tight mb-6">
          {t("title")}
        </h1>
        <p className="text-white/70 text-base md:text-lg mb-10 leading-relaxed max-w-xl mx-auto">
          {t("description")}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/produits" className="button-gold group">
            {t("ctaPrimary")}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
