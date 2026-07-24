import { successResponse, errorResponse } from "@/lib/api-helpers";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message } = body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return errorResponse("Nom, email et message sont obligatoires", 400);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return errorResponse("Email invalide", 400);
    }

    console.log("--- Contact Form Submission ---");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Phone:", phone || "—");
    console.log("Subject:", subject || "—");
    console.log("Message:", message);
    console.log("--- End ---");

    return successResponse(null, "Message envoyé avec succès");
  } catch (error) {
    console.error("Contact POST error:", error);
    return errorResponse("Erreur interne du serveur", 500);
  }
}
