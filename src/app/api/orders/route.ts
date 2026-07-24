import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { orderSchema } from "@/lib/validations";
import { successResponse, errorResponse, getAuthToken } from "@/lib/api-helpers";

export async function GET(request: Request) {
  try {
    const token = getAuthToken(request);
    if (!token) return errorResponse("Non authentifié", 401);

    const admin = await requireAdmin(token);
    if (!admin) return errorResponse("Accès non autorisé", 403);

    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "20")));
    const status = searchParams.get("status") || "";
    const search = searchParams.get("search") || "";

    const where: Record<string, unknown> = {};
    if (status) where.status = status;
    if (search) {
      where.OR = [
        { orderNumber: { contains: search, mode: "insensitive" } },
        { guestEmail: { contains: search, mode: "insensitive" } },
        { guestPhone: { contains: search, mode: "insensitive" } },
      ];
    }

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where: where as any,
        include: {
          items: true,
          user: { select: { id: true, name: true, email: true } },
        },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.order.count({ where: where as any }),
    ]);

    return successResponse({
      orders,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit), hasMore: page * limit < total },
    });
  } catch (error) {
    console.error("Orders GET error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = orderSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse("Données invalides", 400, parsed.error.errors);
    }

    const data = parsed.data;
    const orderNumber = `MPM-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    const variantIds = data.items.map((i) => i.variantId).filter(Boolean) as string[];
    const existingVariants = variantIds.length
      ? new Set((await prisma.productVariant.findMany({ where: { id: { in: variantIds } }, select: { id: true } })).map((v) => v.id))
      : new Set<string>();

    const order = await prisma.order.create({
      data: {
        orderNumber,
        guestEmail: data.guestEmail || null,
        guestPhone: data.guestPhone || null,
        guestName: data.guestName || null,
        guestCity: data.guestCity || null,
        guestAddress: data.guestAddress || null,
        subtotal: data.subtotal,
        discountAmount: data.discountAmount,
        shippingCost: data.shippingCost,
        taxAmount: data.taxAmount,
        total: data.total,
        currency: data.currency,
        paymentMethod: data.paymentMethod,
        status: data.status,
        paymentStatus: data.paymentStatus,
        shippingStatus: data.shippingStatus,
        customerNote: data.customerNote || null,
        items: {
          create: data.items.map((item) => ({
            productId: item.productId,
            variantId: item.variantId && existingVariants.has(item.variantId) ? item.variantId : null,
            productName: item.productName,
            productNameAr: item.productNameAr || null,
            variantName: item.variantName || null,
            sku: item.sku || null,
            image: item.image || null,
            unitPrice: item.unitPrice,
            originalPrice: item.originalPrice || null,
            quantity: item.quantity,
            totalPrice: item.totalPrice,
            taxRate: item.taxRate,
            taxAmount: item.taxAmount,
          })),
        },
        statusHistory: {
          create: {
            status: data.status,
            note: "Commande créée",
          },
        },
      },
      include: { items: true },
    });

    return successResponse(order, "Commande créée avec succès", 201);
  } catch (error: any) {
    console.error("Orders POST error:", error);
    const message = error?.meta?.message || error?.message || "Erreur interne du serveur";
    return errorResponse(message, 500);
  }
}
