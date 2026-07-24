import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { productSchema } from "@/lib/validations";
import { successResponse, errorResponse, getAuthToken } from "@/lib/api-helpers";

async function getProductByIdOrSlug(idOrSlug: string) {
  return prisma.product.findFirst({
    where: {
      OR: [{ id: idOrSlug }, { slug: idOrSlug }],
    },
    include: {
      brand: true,
      images: { orderBy: { position: "asc" } },
      variants: { where: { isActive: true }, orderBy: { sortOrder: "asc" } },
      categories: { include: { category: true } },
      collections: { include: { collection: true } },
      notes: { include: { note: true }, orderBy: { type: "asc" } },
    },
  });
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const product = await getProductByIdOrSlug(slug);

    if (!product) {
      return errorResponse("Produit non trouvé", 404);
    }

    const mapped = {
      ...product,
      categories: product.categories.map((pc) => pc.category),
      collections: product.collections.map((pc) => pc.collection),
      discountPercentage: product.compareAtPrice
        ? Math.round(((product.compareAtPrice - product.basePrice) / product.compareAtPrice) * 100)
        : undefined,
    };

    return successResponse(mapped);
  } catch (error) {
    console.error("Product GET error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const token = getAuthToken(request);
    if (!token) {
      return errorResponse("Non authentifié", 401);
    }

    const admin = await requireAdmin(token);
    if (!admin) {
      return errorResponse("Accès non autorisé", 403);
    }

    const product = await getProductByIdOrSlug(slug);
    if (!product) {
      return errorResponse("Produit non trouvé", 404);
    }

    const body = await request.json();
    const parsed = productSchema.partial().safeParse(body);
    if (!parsed.success) {
      return errorResponse("Données invalides", 400, parsed.error.errors);
    }

    const { variants, images, categories, collections, notes, ...productData } = parsed.data;

    const updated = await prisma.product.update({
      where: { id: product.id },
      data: {
        ...productData,
        ...(variants
          ? {
              variants: {
                deleteMany: {},
                createMany: { data: variants },
              },
            }
          : {}),
        ...(images
          ? {
              images: {
                deleteMany: {},
                createMany: { data: images },
              },
            }
          : {}),
        ...(categories
          ? {
              categories: {
                deleteMany: {},
                create: categories.map((categoryId: string) => ({
                  category: { connect: { id: categoryId } },
                })),
              },
            }
          : {}),
        ...(collections
          ? {
              collections: {
                deleteMany: {},
                create: collections.map((collectionId: string) => ({
                  collection: { connect: { id: collectionId } },
                })),
              },
            }
          : {}),
        ...(notes
          ? {
              notes: {
                deleteMany: {},
                create: notes.map((note: { noteId: string; type: string }) => ({
                  note: { connect: { id: note.noteId } },
                  type: note.type,
                })),
              },
            }
          : {}),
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

    return successResponse(updated, "Produit mis à jour avec succès");
  } catch (error) {
    console.error("Product PATCH error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const token = getAuthToken(request);
    if (!token) {
      return errorResponse("Non authentifié", 401);
    }

    const admin = await requireAdmin(token);
    if (!admin) {
      return errorResponse("Accès non autorisé", 403);
    }

    const product = await getProductByIdOrSlug(slug);
    if (!product) {
      return errorResponse("Produit non trouvé", 404);
    }

    await prisma.product.delete({ where: { id: product.id } });

    return successResponse(null, "Produit supprimé avec succès");
  } catch (error) {
    console.error("Product DELETE error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}
