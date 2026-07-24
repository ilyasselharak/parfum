import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { collectionSchema } from "@/lib/validations";
import { successResponse, errorResponse, getAuthToken } from "@/lib/api-helpers";

async function getCollectionByIdOrSlug(idOrSlug: string) {
  return prisma.collection.findFirst({
    where: { OR: [{ id: idOrSlug }, { slug: idOrSlug }] },
    include: { _count: { select: { products: true } } },
  });
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const collection = await prisma.collection.findFirst({
      where: { OR: [{ id: slug }, { slug }] },
      include: {
        _count: { select: { products: true } },
        products: {
          include: {
            product: {
              include: {
                brand: true,
                images: { orderBy: { position: "asc" } },
                variants: { where: { isActive: true } },
              },
            },
          },
        },
      },
    });

    if (!collection) return errorResponse("Collection non trouvée", 404);

    return successResponse(collection);
  } catch (error) {
    console.error("Collection GET error:", error);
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

    const collection = await getCollectionByIdOrSlug(slug);
    if (!collection) return errorResponse("Collection non trouvée", 404);

    const body = await request.json();
    const parsed = collectionSchema.partial().safeParse(body);
    if (!parsed.success) {
      return errorResponse("Données invalides", 400, parsed.error.errors);
    }

    const updated = await prisma.collection.update({
      where: { id: collection.id },
      data: parsed.data,
    });

    return successResponse(updated, "Collection mise à jour avec succès");
  } catch (error) {
    console.error("Collection PATCH error:", error);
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

    const collection = await getCollectionByIdOrSlug(slug);
    if (!collection) return errorResponse("Collection non trouvée", 404);

    await prisma.collection.delete({ where: { id: collection.id } });

    return successResponse(null, "Collection supprimée avec succès");
  } catch (error) {
    console.error("Collection DELETE error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}
