import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-helpers";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { code } = body;

    if (!code) return errorResponse("Code coupon requis", 400);

    const coupon = await prisma.coupon.findUnique({ where: { code: code.toUpperCase() } });

    if (!coupon) return errorResponse("Code coupon invalide", 404);
    if (coupon.status !== "ACTIVE") return errorResponse("Ce coupon n'est plus valide", 400);
    if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
      return errorResponse("Ce coupon a expiré", 400);
    }
    if (coupon.startsAt && new Date(coupon.startsAt) > new Date()) {
      return errorResponse("Ce coupon n'est pas encore valide", 400);
    }
    if (coupon.maxUses && coupon.usageCount >= coupon.maxUses) {
      return errorResponse("Ce coupon a atteint sa limite d'utilisation", 400);
    }

    return successResponse({
      ...coupon,
      isValid: true,
      discountAmount: coupon.type === "PERCENTAGE"
        ? undefined
        : coupon.value,
    }, "Code coupon valide");
  } catch (error) {
    console.error("Coupon verify error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}
