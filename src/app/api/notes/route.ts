import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-helpers";

export async function GET() {
  try {
    const notes = await prisma.note.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    });
    return successResponse(notes);
  } catch (error) {
    console.error("Notes GET error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}
