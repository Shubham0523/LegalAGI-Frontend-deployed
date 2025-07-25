"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Message, ChatSession } from "@/utils/types";
import { apiClient } from "@/lib/api-client";
import { MessageList } from "./MessageList";
import { MessageInput } from "./MessageInput";
import { Sidebar } from "./Sidebar";
import { useCallback } from "react";

interface ChatInterfaceProps {
  initialChatId?: string;
  initialMessages?: Message[];
  initialSession?: ChatSession;
}

export function ChatInterface({
  initialChatId,
  initialMessages = [],
  initialSession,
}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(
    initialSession || null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  const loadChat = useCallback(
    async (chatId: string) => {
      setIsLoading(true);
      setError(null);

      try {
        const chatData = await apiClient.getChat(chatId);
        setMessages(chatData.messages);
        setCurrentSession(chatData.session);
      } catch (error) {
        console.error("Failed to load chat:", error);
        setError("Failed to load chat messages");
        router.push("/");
      } finally {
        setIsLoading(false);
      }
    },
    [router]
  );

  // Load sessions on component mount
  useEffect(() => {
    loadSessions();
  }, []);

  // Load chat when chatId changes
  useEffect(() => {
    if (initialChatId && initialChatId !== currentSession?.id) {
      loadChat(initialChatId);
    }
  }, [initialChatId, currentSession?.id, loadChat]);

  const loadSessions = async () => {
    try {
      const sessionsData = await apiClient.getSessions();
      setSessions(sessionsData);
    } catch (error) {
      console.error("Failed to load sessions:", error);
      setError("Failed to load chat sessions");
    }
  };

  const handleSendMessage = async (message: string) => {
    if (isSending) return;

    setIsSending(true);
    setError(null);

    // Optimistically add user message
    const tempUserMessage: Message = {
      id: `temp-${Date.now()}`,
      chatId: currentSession?.id || "",
      userId: "",
      content: message,
      response: null,
      role: "USER",
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, tempUserMessage]);

    try {
      // Create a new session if there isn't one
      const chatId = currentSession?.id || "";

      const response = await apiClient.sendMessage({
        message,
        chatId, // Now this is guaranteed to be a string
      });

      // If this is a new chat, update the URL and current session
      if (!currentSession || currentSession.id !== response.chatId) {
        router.push(`/chat/${response.chatId}`);
        await loadSessions(); // Refresh sessions list
        await loadChat(response.chatId); // Load the new chat
      } else {
        // Remove temp message and add real messages
        setMessages((prev) => {
          const withoutTemp = prev.filter((m) => m.id !== tempUserMessage.id);
          return [
            ...withoutTemp,
            response.message,
            {
              id: `assistant-${Date.now()}`,
              chatId: response.chatId,
              userId: response.message.userId,
              content: response.response,
              response: null,
              role: "ASSISTANT" as const,
              createdAt: new Date(),
            },
          ];
        });
      }
    } catch (error) {
      console.error("Failed to send message:", error);
      setError(
        error instanceof Error ? error.message : "Failed to send message"
      );

      // Remove the optimistic message on error
      setMessages((prev) => prev.filter((m) => m.id !== tempUserMessage.id));
    } finally {
      setIsSending(false);
    }
  };

  const handleNewChat = async () => {
    setIsLoading(true);
    try {
      const newSession = await apiClient.createSession();
      setSessions((prev) => [newSession, ...prev]);
      setCurrentSession(newSession);
      setMessages([]);
      router.push(`/chat/${newSession.id}`);
    } catch (error) {
      console.error("Failed to create new chat:", error);
      setError("Failed to create new chat");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteChat = async (chatId: string) => {
    try {
      await apiClient.deleteSession(chatId);
      setSessions((prev) => prev.filter((s) => s.id !== chatId));

      if (currentSession?.id === chatId) {
        setCurrentSession(null);
        setMessages([]);
      }
    } catch (error) {
      console.error("Failed to delete chat:", error);
      setError("Failed to delete chat");
    }
  };

  return (
    <div className="flex h-screen bg-white">
      <Sidebar
        sessions={sessions}
        currentChatId={currentSession?.id}
        onNewChat={handleNewChat}
        onDeleteChat={handleDeleteChat}
        isLoading={isLoading}
      />

      <div className="flex-1 flex flex-col md:ml-0">
        {/* Error Banner */}
        {error && (
          <div className="bg-red-50 border-b border-red-200 p-3">
            <div className="text-red-800 text-sm flex items-center justify-between">
              <span>{error}</span>
              <button
                onClick={() => setError(null)}
                className="text-red-600 hover:text-red-800"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col min-h-0">
          <MessageList messages={messages} isLoading={isLoading || isSending} />

          <MessageInput
            onSendMessage={handleSendMessage}
            isLoading={isSending}
            disabled={isLoading}
          />
        </div>
      </div>
    </div>
  );
}
