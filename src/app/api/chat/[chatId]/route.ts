import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUserId, createErrorResponse } from "@/lib/auth-utils";
import { GetChatResponse } from "@/utils/types";

interface RouteParams {
  params: Promise<{ chatId: string }>;
}

// GET /api/chat/[chatId] - Get specific chat messages
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { chatId } = await params;
    const userId = await getAuthenticatedUserId();

    // Verify session exists and belongs to user
    const session = await prisma.chatSession.findFirst({
      where: {
        id: chatId,
        userId,
      },
    });

    if (!session) {
      return createErrorResponse("Chat session not found", 404);
    }

    // Get all messages for this chat
    const messages = await prisma.message.findMany({
      where: { chatId },
      orderBy: { createdAt: "asc" },
    });

    const response: GetChatResponse = {
      messages,
      session,
    };

    return Response.json(response);
  } catch (error) {
    console.error("Get chat error:", error);

    if (error instanceof Error && error.message === "Unauthorized") {
      return createErrorResponse("Unauthorized", 401);
    }

    return createErrorResponse("Internal server error", 500);
  }
}

// DELETE /api/chat/[chatId] - Delete chat session
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { chatId } = await params;
    const userId = await getAuthenticatedUserId();

    // Verify session exists and belongs to user
    const session = await prisma.chatSession.findFirst({
      where: {
        id: chatId,
        userId,
      },
    });

    if (!session) {
      return createErrorResponse("Chat session not found", 404);
    }

    // Delete session (messages will be cascade deleted)
    await prisma.chatSession.delete({
      where: { id: chatId },
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Delete chat error:", error);

    if (error instanceof Error && error.message === "Unauthorized") {
      return createErrorResponse("Unauthorized", 401);
    }

    return createErrorResponse("Internal server error", 500);
  }
}
