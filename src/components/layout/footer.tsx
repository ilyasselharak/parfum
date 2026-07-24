"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useParams } from "next/navigation";
import type { Locale } from "@/i18n/navigation";
import { NAVIGATION, SITE_CONFIG } from "@/lib/constants";
import Image from "next/image";
import { Instagram, Facebook, Youtube, Mail, Phone, MapPin } from "lucide-react";

const socialLinks = [
  { icon: Instagram, href: SITE_CONFIG.social.instagram, label: "Instagram" },
  { icon: Facebook, href: SITE_CONFIG.social.facebook, label: "Facebook" },
  { icon: Youtube, href: SITE_CONFIG.social.youtube, label: "YouTube" },
];

export function Footer() {
  const t = useTranslations();
  const params = useParams();
  const locale = params.locale as Locale;

  const footerColumns = [
    {
      title: "المتجر",
      links: NAVIGATION.footer.shop,
    },
    {
      title: "الشركة",
      links: NAVIGATION.footer.company,
    },
    {
      title: "قانوني",
      links: NAVIGATION.footer.legal,
    },
  ];

  return (
    <footer className="bg-black text-white">
      <div className="container-luxury section-padding-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <Image
              src="/images/logo.png"
              alt="nmirapureparfume"
              width={80}
              height={32}
              className="h-2xl w-auto object-contain mb-4"
            />
            <p className="text-white/60 text-sm mb-6 leading-relaxed max-w-xs">
              {t("footer.tagline", { fallback: "L'Art du Parfum au Maroc." })}
            </p>
            <div className="space-y-2 text-sm text-white/60">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                <span>{SITE_CONFIG.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <span>{SITE_CONFIG.phones.join(" / ")}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <span>{SITE_CONFIG.email}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-black transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4 className="font-medium text-sm uppercase tracking-wider mb-4 text-white/80">
                {column.title}
              </h4>
              <ul className="space-y-2.5">
                {column.links.map((link, linkIndex) => (
                  <li key={`${column.title}-${linkIndex}-${link.href}`}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 hover:text-gold transition-colors"
                    >
                      {locale === "ar" && link.labelAr ? link.labelAr : link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-luxury py-6">
          <p className="text-sm text-white/40 text-center">
            {t("footer.copyright", { year: new Date().getFullYear(), fallback: `© ${new Date().getFullYear()} nmirapureparfume` })}
          </p>
        </div>
      </div>
    </footer>
  );
}
