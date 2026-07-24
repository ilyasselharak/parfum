import { prisma } from "@/lib/prisma";
import { authenticateUser, hashPassword, comparePassword } from "@/lib/auth";
import { changePasswordSchema } from "@/lib/validations";
import { successResponse, errorResponse, getAuthToken } from "@/lib/api-helpers";

export async function POST(request: Request) {
  try {
    const token = getAuthToken(request);
    if (!token) return errorResponse("Non authentifié", 401);

    const payload = await authenticateUser(token);
    if (!payload) return errorResponse("Token invalide ou expiré", 401);

    const body = await request.json();
    const parsed = changePasswordSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse("Données invalides", 400, parsed.error.errors);
    }

    const user = await prisma.user.findUnique({ where: { id: payload.userId } });
    if (!user) return errorResponse("Utilisateur non trouvé", 404);

    const valid = await comparePassword(parsed.data.currentPassword, user.passwordHash);
    if (!valid) return errorResponse("Mot de passe actuel incorrect", 400);

    const newHash = await hashPassword(parsed.data.newPassword);
    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash: newHash },
    });

    return successResponse(null, "Mot de passe modifié avec succès");
  } catch (error) {
    console.error("Change password error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}
