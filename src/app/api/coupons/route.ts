import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { successResponse, errorResponse, getAuthToken } from "@/lib/api-helpers";
import { z } from "zod";

const couponSchema = z.object({
  code: z.string().min(1),
  name: z.string().min(1),
  description: z.string().optional().nullable(),
  type: z.enum(["PERCENTAGE", "FIXED_AMOUNT", "BUY_X_GET_Y", "FREE_SHIPPING"]),
  value: z.number().positive(),
  minOrderAmount: z.number().optional().nullable(),
  maxDiscount: z.number().optional().nullable(),
  maxUses: z.number().int().optional().nullable(),
  maxUsesPerUser: z.number().int().default(1),
  startsAt: z.string().datetime().optional().nullable(),
  expiresAt: z.string().datetime().optional().nullable(),
  status: z.enum(["ACTIVE", "INACTIVE", "EXPIRED"]).default("ACTIVE"),
});

export async function GET() {
  try {
    const coupons = await prisma.coupon.findMany({ orderBy: { createdAt: "desc" } });
    return successResponse(coupons);
  } catch (error) {
    console.error("Coupons GET error:", error);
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
    const parsed = couponSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse("Données invalides", 400, parsed.error.errors);
    }

    const exists = await prisma.coupon.findUnique({ where: { code: parsed.data.code } });
    if (exists) return errorResponse("Ce code coupon existe déjà", 409);

    const coupon = await prisma.coupon.create({
      data: {
        ...parsed.data,
        startsAt: parsed.data.startsAt ? new Date(parsed.data.startsAt) : null,
        expiresAt: parsed.data.expiresAt ? new Date(parsed.data.expiresAt) : null,
      },
    });

    return successResponse(coupon, "Coupon créé avec succès", 201);
  } catch (error) {
    console.error("Coupons POST error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}
