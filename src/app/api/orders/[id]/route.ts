import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { updateOrderStatusSchema } from "@/lib/validations";
import { successResponse, errorResponse, getAuthToken } from "@/lib/api-helpers";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const token = getAuthToken(request);
    if (!token) return errorResponse("Non authentifié", 401);

    const admin = await requireAdmin(token);
    if (!admin) return errorResponse("Accès non autorisé", 403);

    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: { select: { id: true, slug: true, name: true, images: { where: { isPrimary: true }, take: 1 } } },
            variant: { select: { id: true, name: true, sku: true } },
          },
        },
        user: { select: { id: true, name: true, email: true, phone: true } },
        statusHistory: { orderBy: { createdAt: "desc" } },
      },
    });

    if (!order) return errorResponse("Commande non trouvée", 404);

    return successResponse(order);
  } catch (error) {
    console.error("Order GET error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const token = getAuthToken(request);
    if (!token) return errorResponse("Non authentifié", 401);

    const admin = await requireAdmin(token);
    if (!admin) return errorResponse("Accès non autorisé", 403);

    const order = await prisma.order.findUnique({ where: { id } });
    if (!order) return errorResponse("Commande non trouvée", 404);

    const body = await request.json();
    const parsed = updateOrderStatusSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse("Données invalides", 400, parsed.error.errors);
    }

    const updated = await prisma.order.update({
      where: { id },
      data: {
        status: parsed.data.status,
        statusHistory: {
          create: {
            status: parsed.data.status,
            note: parsed.data.note || `Statut mis à jour vers ${parsed.data.status}`,
            createdBy: admin.userId,
          },
        },
      },
      include: {
        items: true,
        statusHistory: { orderBy: { createdAt: "desc" } },
      },
    });

    return successResponse(updated, "Statut de la commande mis à jour");
  } catch (error) {
    console.error("Order PATCH error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const token = getAuthToken(request);
    if (!token) return errorResponse("Non authentifié", 401);

    const admin = await requireAdmin(token);
    if (!admin) return errorResponse("Accès non autorisé", 403);

    const order = await prisma.order.findUnique({ where: { id } });
    if (!order) return errorResponse("Commande non trouvée", 404);

    await prisma.order.delete({ where: { id } });

    return successResponse(null, "Commande supprimée avec succès");
  } catch (error) {
    console.error("Order DELETE error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}
