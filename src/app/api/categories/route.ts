import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { categorySchema } from "@/lib/validations";
import { successResponse, errorResponse, getAuthToken } from "@/lib/api-helpers";

export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      where: { isActive: true },
      include: { _count: { select: { products: true } } },
      orderBy: { sortOrder: "asc" },
    });

    const mapped = categories.map((c) => ({
      ...c,
      productCount: c._count.products,
    }));

    return successResponse(mapped);
  } catch (error) {
    console.error("Categories GET error:", error);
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
    const parsed = categorySchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse("Données invalides", 400, parsed.error.errors);
    }

    const slugExists = await prisma.category.findUnique({ where: { slug: parsed.data.slug } });
    if (slugExists) return errorResponse("Ce slug est déjà utilisé", 409);

    const category = await prisma.category.create({ data: parsed.data });

    return successResponse(category, "Catégorie créée avec succès", 201);
  } catch (error) {
    console.error("Categories POST error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}
