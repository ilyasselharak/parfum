import { type Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";

interface MetadataParams {
  title?: string;
  description?: string;
  image?: string;
  locale?: string;
  noIndex?: boolean;
}

export function generateMetadata({
  title,
  description,
  image,
  locale = "fr",
  noIndex = false,
}: MetadataParams): Metadata {
  const metaTitle = title ? `${title} | ${SITE_CONFIG.name}` : SITE_CONFIG.name;
  const metaDescription = description || SITE_CONFIG.description;
  const ogImage = image || `${SITE_CONFIG.url}/images/og-default.jpg`;

  return {
    title: metaTitle,
    description: metaDescription,
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      images: [{ url: ogImage, width: 1200, height: 630 }],
      locale: locale === "ar" ? "ar_MA" : "fr_FR",
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [ogImage],
    },
    robots: noIndex ? { index: false, follow: false } : undefined,
    alternates: {
      canonical: "/",
      languages: {
        fr: "/fr",
        ar: "/ar",
        "x-default": "/fr",
      },
    },
  };
}

export const genMeta = generateMetadata;
