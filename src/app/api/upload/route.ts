import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { successResponse, errorResponse, getAuthToken } from "@/lib/api-helpers";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(request: Request) {
  try {
    const token = getAuthToken(request);
    if (!token) return errorResponse("Non authentifié", 401);

    const admin = await requireAdmin(token);
    if (!admin) return errorResponse("Accès non autorisé", 403);

    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) return errorResponse("Aucun fichier fourni", 400);

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const originalName = file.name;
    const ext = path.extname(originalName);
    const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads");

    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, filename), buffer);

    const url = `/uploads/${filename}`;

    const media = await prisma.media.create({
      data: {
        filename,
        originalName,
        url,
        mimeType: file.type,
        fileSize: file.size,
        type: file.type.startsWith("image/") ? "IMAGE" : "DOCUMENT",
        uploadedBy: admin.userId,
      },
    });

    return successResponse(media, "Fichier uploadé avec succès", 201);
  } catch (error) {
    console.error("Upload error:", error);
    return errorResponse("Erreur lors de l'upload", 500);
  }
}
