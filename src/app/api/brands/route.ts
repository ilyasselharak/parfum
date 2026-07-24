import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { brandSchema } from "@/lib/validations";
import { successResponse, errorResponse, getAuthToken } from "@/lib/api-helpers";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const isFeatured = searchParams.get("isFeatured");
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "50")));

    const where: Record<string, unknown> = {};
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { nameAr: { contains: search, mode: "insensitive" } },
      ];
    }
    if (isFeatured === "true") where.isFeatured = true;

    const [brands, total] = await Promise.all([
      prisma.brand.findMany({
        where: where as any,
        include: { _count: { select: { products: true } } },
        orderBy: { sortOrder: "asc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.brand.count({ where: where as any }),
    ]);

    const mapped = brands.map((b) => ({
      ...b,
      productCount: b._count.products,
    }));

    return successResponse({
      brands: mapped,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit), hasMore: page * limit < total },
    });
  } catch (error) {
    console.error("Brands GET error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}

export async function POST(request: Request) {
  try {
    const token = getAuthToken(request);
    if (!token) return errorResponse("Non authentifié", 401);

    const admin = await requireAdmin(token);
    if (!admin) return errorResponse("Accès non autorisé", 403);

    const body = await request.json();
    const parsed = brandSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse("Données invalides", 400, parsed.error.errors);
    }

    const slugExists = await prisma.brand.findUnique({ where: { slug: parsed.data.slug } });
    if (slugExists) {
      return errorResponse("Ce slug est déjà utilisé", 409);
    }

    const brand = await prisma.brand.create({ data: parsed.data });

    return successResponse(brand, "Marque créée avec succès", 201);
  } catch (error) {
    console.error("Brands POST error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}
