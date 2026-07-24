import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { successResponse, errorResponse, getAuthToken } from "@/lib/api-helpers";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const token = getAuthToken(request);
    if (!token) return errorResponse("Non authentifié", 401);

    const admin = await requireAdmin(token);
    if (!admin) return errorResponse("Accès non autorisé", 403);

    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        firstName: true,
        lastName: true,
        phone: true,
        avatar: true,
        role: true,
        totalOrders: true,
        totalSpent: true,
        loyaltyPoints: true,
        createdAt: true,
        updatedAt: true,
        addresses: { orderBy: { isDefault: "desc" } },
        orders: {
          select: { id: true, orderNumber: true, total: true, status: true, createdAt: true },
          orderBy: { createdAt: "desc" },
          take: 10,
        },
      },
    });

    if (!user) return errorResponse("Utilisateur non trouvé", 404);

    return successResponse(user);
  } catch (error) {
    console.error("User GET error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}
