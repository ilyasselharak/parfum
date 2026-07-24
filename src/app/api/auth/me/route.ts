import { prisma } from "@/lib/prisma";
import { authenticateUser } from "@/lib/auth";
import { successResponse, errorResponse, getAuthToken } from "@/lib/api-helpers";

export async function GET(request: Request) {
  try {
    const token = getAuthToken(request);
    if (!token) {
      return errorResponse("Non authentifié", 401);
    }

    const payload = await authenticateUser(token);
    if (!payload) {
      return errorResponse("Token invalide ou expiré", 401);
    }

    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: {
        id: true,
        email: true,
        name: true,
        firstName: true,
        lastName: true,
        phone: true,
        avatar: true,
        role: true,
        createdAt: true,
        updatedAt: true,
        totalOrders: true,
        totalSpent: true,
        loyaltyPoints: true,
        preferredLanguage: true,
        preferredCurrency: true,
        newsletterSubscribed: true,
        addresses: {
          orderBy: { isDefault: "desc" },
          take: 10,
        },
      },
    });

    if (!user) {
      return errorResponse("Utilisateur non trouvé", 404);
    }

    return successResponse(user, "Profil récupéré");
  } catch (error) {
    console.error("Me error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}
