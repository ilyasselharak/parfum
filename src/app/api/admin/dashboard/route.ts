import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { successResponse, errorResponse, getAuthToken } from "@/lib/api-helpers";

export async function GET(request: Request) {
  try {
    const token = getAuthToken(request);
    if (!token) return errorResponse("Non authentifié", 401);

    const admin = await requireAdmin(token);
    if (!admin) return errorResponse("Accès non autorisé", 403);

    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const [todayOrders, totalOrders, totalProducts, totalCustomers, recentOrders] = await Promise.all([
      prisma.order.findMany({
        where: { createdAt: { gte: startOfDay } },
        select: { total: true, status: true },
      }),
      prisma.order.count(),
      prisma.product.count(),
      prisma.order.findMany({
        where: { OR: [{ userId: { not: null } }, { guestPhone: { not: null } }] },
        select: { userId: true, guestPhone: true },
      }),
      prisma.order.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true,
          orderNumber: true,
          guestName: true,
          guestEmail: true,
          total: true,
          status: true,
          createdAt: true,
        },
      }),
    ]);

    const todaySales = todayOrders.reduce((sum, o) => sum + o.total, 0);
    const todayOrderCount = todayOrders.length;

    const uniqueCustomers = new Set<string>();
    totalCustomers.forEach((o) => {
      if (o.userId) uniqueCustomers.add(`user:${o.userId}`);
      if (o.guestPhone) uniqueCustomers.add(`phone:${o.guestPhone}`);
    });

    const statusCounts: Record<string, number> = {};
    todayOrders.forEach((o) => {
      statusCounts[o.status] = (statusCounts[o.status] || 0) + 1;
    });

    return successResponse({
      todaySales,
      todayOrderCount,
      totalOrders,
      totalProducts,
      totalCustomers: uniqueCustomers.size,
      statusCounts,
      recentOrders,
    });
  } catch (error: any) {
    console.error("Dashboard GET error:", error);
    return errorResponse(error?.message || "Erreur interne du serveur", 500);
  }
}
