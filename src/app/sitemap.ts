import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://nmirapureparfume.com";
  const locales = ["ar"];

  const staticRoutes = [
    { path: "", priority: 1.0, freq: "daily" as const },
    { path: "/collections", priority: 0.8, freq: "weekly" as const },
    { path: "/marques", priority: 0.8, freq: "weekly" as const },
    { path: "/offres", priority: 0.6, freq: "weekly" as const },
    { path: "/cadeaux", priority: 0.6, freq: "weekly" as const },
    { path: "/quiz", priority: 0.5, freq: "monthly" as const },
    { path: "/a-propos", priority: 0.5, freq: "monthly" as const },
    { path: "/contact", priority: 0.6, freq: "monthly" as const },
    { path: "/faq", priority: 0.5, freq: "monthly" as const },
    { path: "/livraison", priority: 0.5, freq: "monthly" as const },
    { path: "/conditions", priority: 0.4, freq: "monthly" as const },
    { path: "/confidentialite", priority: 0.4, freq: "monthly" as const },
  ];

  const sitemap: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of staticRoutes) {
      sitemap.push({
        url: `${baseUrl}/${locale}${route.path}`,
        lastModified: new Date(),
        changeFrequency: route.freq,
        priority: route.priority,
      });
    }
  }

  try {
    const [products, brands, collections] = await Promise.all([
      prisma.product.findMany({
        where: { status: "ACTIVE" },
        select: { slug: true, updatedAt: true },
      }),
      prisma.brand.findMany({
        where: { isActive: true },
        select: { slug: true, updatedAt: true },
      }),
      prisma.collection.findMany({
        where: { isActive: true },
        select: { slug: true, updatedAt: true },
      }),
    ]);

    for (const locale of locales) {
      for (const product of products) {
        sitemap.push({
          url: `${baseUrl}/${locale}/produit/${product.slug}`,
          lastModified: product.updatedAt,
          changeFrequency: "weekly",
          priority: 0.7,
        });
      }
      for (const brand of brands) {
        sitemap.push({
          url: `${baseUrl}/${locale}/marques/${brand.slug}`,
          lastModified: brand.updatedAt,
          changeFrequency: "weekly",
          priority: 0.6,
        });
      }
      for (const collection of collections) {
        sitemap.push({
          url: `${baseUrl}/${locale}/collections/${collection.slug}`,
          lastModified: collection.updatedAt,
          changeFrequency: "weekly",
          priority: 0.7,
        });
      }
    }
  } catch {
    // If DB unavailable, serve static routes only
  }

  return sitemap;
}
