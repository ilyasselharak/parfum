import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { successResponse, errorResponse, getAuthToken } from "@/lib/api-helpers";

export async function GET() {
  try {
    const media = await prisma.media.findMany({ orderBy: { createdAt: "desc" }, take: 50 });
    return successResponse(media);
  } catch (error) {
    console.error("Media GET error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}

export async function DELETE(request: Request) {
  try {
    const token = getAuthToken(request);
    if (!token) return errorResponse("Non authentifié", 401);
    const admin = await requireAdmin(token);
    if (!admin) return errorResponse("Accès non autorisé", 403);

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) return errorResponse("ID du média requis", 400);

    const media = await prisma.media.findUnique({ where: { id } });
    if (!media) return errorResponse("Média non trouvé", 404);

    await prisma.media.delete({ where: { id } });

    return successResponse(null, "Média supprimé avec succès");
  } catch (error) {
    console.error("Media DELETE error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}
