import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUserId, createErrorResponse } from "@/lib/auth-utils";
import { askFastAPI } from "@/lib/fastapi-client";
import { CreateChatRequest, CreateChatResponse } from "@/utils/types";

export async function POST(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId();
    const body: CreateChatRequest = await request.json();

    if (!body.message?.trim()) {
      return createErrorResponse("Message is required", 400);
    }

    // If chatId is provided, verify it exists and belongs to user
    let chatId = body.chatId;
    if (chatId) {
      const existingSession = await prisma.chatSession.findFirst({
        where: {
          id: chatId,
          userId,
        },
      });

      if (!existingSession) {
        return createErrorResponse("Chat session not found", 404);
      }
    } else {
      // Create new chat session
      const newSession = await prisma.chatSession.create({
        data: {
          userId,
          title:
            body.message.substring(0, 50) +
            (body.message.length > 50 ? "..." : ""),
        },
      });
      chatId = newSession.id;
    }

    // Save user message first
    const userMessage = await prisma.message.create({
      data: {
        chatId,
        userId,
        content: body.message,
        role: "USER",
      },
    });

    try {
      // Get AI response from FastAPI
      const aiResponse = await askFastAPI(body.message);

      // Save AI response as separate message
      const assistantMessage = await prisma.message.create({
        data: {
          chatId,
          userId,
          content: aiResponse,
          role: "ASSISTANT",
        },
      });

      // Update session timestamp
      await prisma.chatSession.update({
        where: { id: chatId },
        data: { updatedAt: new Date() },
      });

      const response: CreateChatResponse = {
        chatId: chatId,
        message: userMessage,
        response: aiResponse,
      };

      return Response.json(response);
    } catch (aiError) {
      // If AI fails, still keep the user message but return error
      console.error("AI response failed:", aiError);
      return createErrorResponse("Failed to generate AI response", 500);
    }
  } catch (error) {
    console.error("Chat API error:", error);

    if (error instanceof Error && error.message === "Unauthorized") {
      return createErrorResponse("Unauthorized", 401);
    }

    return createErrorResponse("Internal server error", 500);
  }
}
