import { prisma } from "./prisma";
import { verifyToken, type JwtPayload } from "./jwt";
import bcrypt from "bcryptjs";

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function authenticateUser(token: string): Promise<JwtPayload | null> {
  try {
    const payload = verifyToken(token);
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: { id: true, email: true, role: true },
    });
    if (!user) return null;
    return { userId: user.id, email: user.email, role: user.role };
  } catch {
    return null;
  }
}

export async function requireAdmin(token: string): Promise<JwtPayload | null> {
  const payload = await authenticateUser(token);
  if (!payload || (payload.role !== "ADMIN" && payload.role !== "SUPER_ADMIN")) return null;
  return payload;
}

export function isAdminRole(role: string): boolean {
  return role === "ADMIN" || role === "SUPER_ADMIN";
}
