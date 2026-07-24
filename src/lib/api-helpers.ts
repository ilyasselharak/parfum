import { NextResponse } from "next/server";

export interface ApiSuccessResponse<T = unknown> {
  success: true;
  message: string;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: unknown[];
}

export type ApiResponse<T = unknown> = ApiSuccessResponse<T> | ApiErrorResponse;

export function successResponse<T>(data: T, message = "Succès", status = 200) {
  return NextResponse.json({ success: true, message, data } as ApiSuccessResponse<T>, { status });
}

export function errorResponse(message: string, status = 400, errors?: unknown[]) {
  return NextResponse.json({ success: false, message, ...(errors ? { errors } : {}) } as ApiErrorResponse, { status });
}

export function getAuthToken(request: Request): string | null {
  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) return null;
  return authHeader.slice(7);
}
