import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { productSchema } from "@/lib/validations";
import { successResponse, errorResponse, getAuthToken } from "@/lib/api-helpers";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "20")));
    const search = searchParams.get("search") || "";
    const brandId = searchParams.get("brandId") || "";
    const gender = searchParams.get("gender") || "";
    const status = searchParams.get("status") || "";
    const sort = searchParams.get("sort") || "createdAt";
    const order = searchParams.get("order") || "desc";
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");

    const where: Record<string, unknown> = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { nameAr: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { slug: { contains: search, mode: "insensitive" } },
      ];
    }
    if (brandId) where.brandId = brandId;
    if (gender) where.gender = gender;
    if (status) where.status = status;
    if (minPrice || maxPrice) {
      where.basePrice = {};
      if (minPrice) (where.basePrice as Record<string, unknown>).gte = parseFloat(minPrice);
      if (maxPrice) (where.basePrice as Record<string, unknown>).lte = parseFloat(maxPrice);
    }

    const orderBy: Record<string, string> = {};
    orderBy[sort] = order;

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where: where as any,
        select: {
          id: true,
          slug: true,
          name: true,
          nameAr: true,
          subtitle: true,
          subtitleAr: true,
          description: true,
          shortDescription: true,
          brandId: true,
          gender: true,
          concentration: true,
          status: true,
          basePrice: true,
          compareAtPrice: true,
          quantity: true,
          trackInventory: true,
          season: true,
          occasion: true,
          longevity: true,
          projection: true,
          averageRating: true,
          reviewCount: true,
          totalSold: true,
          isBestseller: true,
          isNew: true,
          isFeatured: true,
          isLimited: true,
          publishedAt: true,
          createdAt: true,
          updatedAt: true,
          brand: { select: { id: true, slug: true, name: true, nameAr: true, country: true } },
          images: { take: 1, orderBy: { position: "asc" }, select: { id: true, url: true, alt: true, isPrimary: true } },
          variants: {
            where: { isActive: true },
            orderBy: { sortOrder: "asc" },
            select: { id: true, name: true, nameAr: true, price: true, compareAtPrice: true, quantity: true, isDefault: true, sku: true },
          },
          categories: { select: { category: { select: { id: true, slug: true, name: true, nameAr: true } } } },
          collections: { select: { collection: { select: { id: true, slug: true, name: true, nameAr: true } } } },
        },
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.product.count({ where: where as any }),
    ]);

    const mapped = products.map((p) => ({
      ...p,
      categories: p.categories.map((pc) => pc.category),
      collections: p.collections.map((pc) => pc.collection),
      discountPercentage: p.compareAtPrice
        ? Math.round(((p.compareAtPrice - p.basePrice) / p.compareAtPrice) * 100)
        : undefined,
    }));

    return successResponse({
      products: mapped,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasMore: page * limit < total,
      },
    });
  } catch (error) {
    console.error("Products GET error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}

export async function POST(request: Request) {
  try {
    const token = getAuthToken(request);
    if (!token) {
      return errorResponse("Non authentifié", 401);
    }

    const admin = await requireAdmin(token);
    if (!admin) {
      return errorResponse("Accès non autorisé", 403);
    }

    const body = await request.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse("Données invalides", 400, parsed.error.errors);
    }

    const { variants, images, categories, collections, notes, ...productData } = parsed.data;

    const slugExists = await prisma.product.findUnique({ where: { slug: productData.slug } });
    if (slugExists) {
      return errorResponse("Ce slug est déjà utilisé", 409);
    }

    const product = await prisma.product.create({
      data: {
        ...productData,
        variants: variants?.length
          ? { createMany: { data: variants } }
          : undefined,
        images: images?.length
          ? { createMany: { data: images } }
          : undefined,
        categories: categories?.length
          ? {
              create: categories.map((categoryId: string) => ({
                category: { connect: { id: categoryId } },
              })),
            }
          : undefined,
        collections: collections?.length
          ? {
              create: collections.map((collectionId: string) => ({
                collection: { connect: { id: collectionId } },
              })),
            }
          : undefined,
        notes: notes?.length
          ? {
              create: notes.map((note: { noteId: string; type: string }) => ({
                note: { connect: { id: note.noteId } },
                type: note.type,
              })),
            }
          : undefined,
      },
      include: {
        brand: true,
        images: { orderBy: { position: "asc" } },
        variants: true,
        categories: { include: { category: true } },
        collections: { include: { collection: true } },
        notes: { include: { note: true } },
      },
    });

    return successResponse(product, "Produit créé avec succès", 201);
  } catch (error) {
    console.error("Products POST error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}
