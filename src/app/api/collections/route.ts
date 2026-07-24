import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { collectionSchema } from "@/lib/validations";
import { successResponse, errorResponse, getAuthToken } from "@/lib/api-helpers";

export async function GET() {
  try {
    const collections = await prisma.collection.findMany({
      orderBy: { sortOrder: "asc" },
      include: { _count: { select: { products: true } } },
    });

    const mapped = collections.map((c) => ({
      ...c,
      productCount: c._count.products,
    }));

    return successResponse(mapped);
  } catch (error) {
    console.error("Collections GET error:", error);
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
    const parsed = collectionSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse("Données invalides", 400, parsed.error.errors);
    }

    const slugExists = await prisma.collection.findUnique({ where: { slug: parsed.data.slug } });
    if (slugExists) {
      return errorResponse("Ce slug est déjà utilisé", 409);
    }

    const collection = await prisma.collection.create({ data: parsed.data });

    return successResponse(collection, "Collection créée avec succès", 201);
  } catch (error) {
    console.error("Collections POST error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}
