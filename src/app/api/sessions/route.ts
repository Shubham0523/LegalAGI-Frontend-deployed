import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUserId, createErrorResponse } from "@/lib/auth-utils";
import {
  CreateSessionRequest,
  CreateSessionResponse,
  GetSessionsResponse,
} from "@/utils/types";

// GET /api/sessions - Get all user's chat sessions
export async function GET() {
  try {
    const userId = await getAuthenticatedUserId();

    const sessions = await prisma.chatSession.findMany({
      where: { userId },
      include: {
        _count: {
          select: { messages: true },
        },
      },
      orderBy: { updatedAt: "desc" },
    });

    const response: GetSessionsResponse = { sessions };
    return Response.json(response);
  } catch (error) {
    console.error("Get sessions error:", error);

    if (error instanceof Error && error.message === "Unauthorized") {
      return createErrorResponse("Unauthorized", 401);
    }

    return createErrorResponse("Internal server error", 500);
  }
}

// POST /api/sessions - Create new chat session
export async function POST(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId();
    const body: CreateSessionRequest = await request.json();

    const session = await prisma.chatSession.create({
      data: {
        userId,
        title: body.title || "New Chat",
      },
      include: {
        _count: {
          select: { messages: true },
        },
      },
    });

    const response: CreateSessionResponse = { session };
    return Response.json(response);
  } catch (error) {
    console.error("Create session error:", error);

    if (error instanceof Error && error.message === "Unauthorized") {
      return createErrorResponse("Unauthorized", 401);
    }

    return createErrorResponse("Internal server error", 500);
  }
}
