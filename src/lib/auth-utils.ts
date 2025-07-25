import { auth } from "@clerk/nextjs/server";
import { NextRequest } from "next/server";

export async function getAuthenticatedUserId(): Promise<string> {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  return userId;
}

export function createErrorResponse(message: string, status: number = 400) {
  return Response.json({ error: message }, { status });
}
