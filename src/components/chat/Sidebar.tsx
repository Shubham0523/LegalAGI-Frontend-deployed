"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChatSession } from "@/utils/types";
import { Plus, MessageSquare, Trash2, Loader2, X, Menu } from "lucide-react";

interface SidebarProps {
  sessions: ChatSession[];
  currentChatId?: string;
  onNewChat: () => Promise<void>;
  onDeleteChat: (chatId: string) => Promise<void>;
  isLoading?: boolean;
}

export function Sidebar({
  sessions,
  currentChatId,
  onNewChat,
  onDeleteChat,
  isLoading,
}: SidebarProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleDeleteChat = async (chatId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (deletingId) return;

    setDeletingId(chatId);
    try {
      await onDeleteChat(chatId);
      if (currentChatId === chatId) {
        router.push("/");
      }
    } catch (error) {
      console.error("Failed to delete chat:", error);
    } finally {
      setDeletingId(null);
    }
  };

  const handleChatClick = (chatId: string) => {
    router.push(`/chat/${chatId}`);
    setIsOpen(false); // Close mobile sidebar
  };

  const handleNewChat = async () => {
    setIsOpen(false); // Close mobile sidebar
    await onNewChat();
  };

  return (
    <>
      {/* Mobile sidebar toggle */}
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden fixed top-4 left-4 z-40 p-2 rounded-lg bg-white shadow-md border"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed md:relative top-0 left-0 h-full w-80 bg-gray-50 border-r border-gray-200 z-50
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-semibold text-gray-900">Nyayra AI</h1>
              <button
                onClick={() => setIsOpen(false)}
                className="md:hidden p-1 rounded hover:bg-gray-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <button
              onClick={handleNewChat}
              disabled={isLoading}
              className="w-full mt-3 flex items-center gap-2 px-3 py-2 rounded-lg
                       bg-blue-600 text-white hover:bg-blue-700 
                       disabled:bg-gray-400 disabled:cursor-not-allowed
                       transition-colors duration-200"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
              New Chat
            </button>
          </div>

          {/* Chat Sessions List */}
          <div className="flex-1 overflow-y-auto p-2">
            {sessions.length === 0 ? (
              <div className="text-center text-gray-500 mt-8">
                <MessageSquare className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm">No conversations yet</p>
              </div>
            ) : (
              <div className="space-y-1">
                {sessions.map((session) => (
                  <div
                    key={session.id}
                    onClick={() => handleChatClick(session.id)}
                    className={`group flex items-center justify-between p-3 rounded-lg cursor-pointer
                             hover:bg-gray-200 transition-colors duration-150 ${
                               currentChatId === session.id ? "bg-gray-200" : ""
                             }`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-gray-500 flex-shrink-0" />
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {session.title || "Untitled Chat"}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                        <span>{session._count?.messages || 0} messages</span>
                        <span>•</span>
                        <span>
                          {new Date(session.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => handleDeleteChat(session.id, e)}
                      disabled={deletingId === session.id}
                      className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-gray-300 
                               transition-opacity duration-150 disabled:cursor-not-allowed"
                    >
                      {deletingId === session.id ? (
                        <Loader2 className="w-4 h-4 animate-spin text-gray-500" />
                      ) : (
                        <Trash2 className="w-4 h-4 text-red-500" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
