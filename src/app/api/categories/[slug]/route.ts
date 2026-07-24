import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { categorySchema } from "@/lib/validations";
import { successResponse, errorResponse, getAuthToken } from "@/lib/api-helpers";

async function getCategoryByIdOrSlug(idOrSlug: string) {
  return prisma.category.findFirst({
    where: { OR: [{ id: idOrSlug }, { slug: idOrSlug }] },
    include: { _count: { select: { products: true } } },
  });
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const category = await getCategoryByIdOrSlug(slug);
    if (!category) return errorResponse("Catégorie non trouvée", 404);

    return successResponse({ ...category, productCount: category._count.products });
  } catch (error) {
    console.error("Category GET error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const token = getAuthToken(request);
    if (!token) return errorResponse("Non authentifié", 401);

    const admin = await requireAdmin(token);
    if (!admin) return errorResponse("Accès non autorisé", 403);

    const category = await getCategoryByIdOrSlug(slug);
    if (!category) return errorResponse("Catégorie non trouvée", 404);

    const body = await request.json();
    const parsed = categorySchema.partial().safeParse(body);
    if (!parsed.success) {
      return errorResponse("Données invalides", 400, parsed.error.errors);
    }

    const updated = await prisma.category.update({
      where: { id: category.id },
      data: parsed.data,
    });

    return successResponse(updated, "Catégorie mise à jour avec succès");
  } catch (error) {
    console.error("Category PATCH error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const token = getAuthToken(request);
    if (!token) return errorResponse("Non authentifié", 401);

    const admin = await requireAdmin(token);
    if (!admin) return errorResponse("Accès non autorisé", 403);

    const category = await getCategoryByIdOrSlug(slug);
    if (!category) return errorResponse("Catégorie non trouvée", 404);

    await prisma.category.delete({ where: { id: category.id } });

    return successResponse(null, "Catégorie supprimée avec succès");
  } catch (error) {
    console.error("Category DELETE error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}
