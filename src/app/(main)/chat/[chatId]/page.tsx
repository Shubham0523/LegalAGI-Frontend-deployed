import { ChatInterface } from "@/components/chat/ChatInterface";
import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { notFound, redirect } from "next/navigation";

interface PageProps {
  params: Promise<{ chatId: string }>;
}

export default async function ChatPage({ params }: PageProps) {
  const { chatId } = await params;
  const { userId } = await auth();

  if (!userId) {
    redirect("/signup");
  }

  // Verify chat session exists and belongs to user
  const session = await prisma.chatSession.findFirst({
    where: {
      id: chatId,
      userId,
    },
  });

  if (!session) {
    notFound();
  }

  // Load initial messages
  const messages = await prisma.message.findMany({
    where: { chatId },
    orderBy: { createdAt: "asc" },
  });

  return (
    <ChatInterface
      initialChatId={chatId}
      initialMessages={messages}
      initialSession={session}
    />
  );
}
