import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { brandSchema } from "@/lib/validations";
import { successResponse, errorResponse, getAuthToken } from "@/lib/api-helpers";

async function getBrandByIdOrSlug(idOrSlug: string, detailed = false) {
  return prisma.brand.findFirst({
    where: { OR: [{ id: idOrSlug }, { slug: idOrSlug }] },
    include: {
      _count: { select: { products: true } },
      products: detailed
        ? {
            where: { status: "ACTIVE" },
            include: {
              brand: true,
              images: { orderBy: { position: "asc" } },
              variants: { where: { isActive: true } },
            },
            orderBy: { createdAt: "desc" },
          }
        : {
            where: { status: "ACTIVE" },
            include: { images: { where: { isPrimary: true }, take: 1 } },
            orderBy: { createdAt: "desc" },
            take: 20,
          },
    },
  });
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const brand = await getBrandByIdOrSlug(slug, true);
    if (!brand) return errorResponse("Marque non trouvée", 404);

    const mapped = {
      ...brand,
      productCount: brand._count.products,
    };

    return successResponse(mapped);
  } catch (error) {
    console.error("Brand GET error:", error);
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

    const brand = await getBrandByIdOrSlug(slug);
    if (!brand) return errorResponse("Marque non trouvée", 404);

    const body = await request.json();
    const parsed = brandSchema.partial().safeParse(body);
    if (!parsed.success) {
      return errorResponse("Données invalides", 400, parsed.error.errors);
    }

    const updated = await prisma.brand.update({
      where: { id: brand.id },
      data: parsed.data,
    });

    return successResponse(updated, "Marque mise à jour avec succès");
  } catch (error) {
    console.error("Brand PATCH error:", error);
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

    const brand = await getBrandByIdOrSlug(slug);
    if (!brand) return errorResponse("Marque non trouvée", 404);

    await prisma.brand.delete({ where: { id: brand.id } });

    return successResponse(null, "Marque supprimée avec succès");
  } catch (error) {
    console.error("Brand DELETE error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}
