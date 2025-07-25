import {
  CreateChatRequest,
  CreateChatResponse,
  CreateSessionResponse,
  GetSessionsResponse,
  GetChatResponse,
  ChatSession,
} from "@/utils/types";

class ApiClient {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const response = await fetch(endpoint, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const error = await response
        .json()
        .catch(() => ({ error: "Network error" }));
      throw new Error(error.error || `HTTP ${response.status}`);
    }

    return response.json();
  }

  async sendMessage(data: CreateChatRequest): Promise<CreateChatResponse> {
    return this.request<CreateChatResponse>("/api/chat", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async getSessions(): Promise<ChatSession[]> {
    const response = await this.request<GetSessionsResponse>("/api/sessions");
    return response.sessions;
  }

  async createSession(title?: string): Promise<ChatSession> {
    const response = await this.request<CreateSessionResponse>(
      "/api/sessions",
      {
        method: "POST",
        body: JSON.stringify({ title }),
      }
    );
    return response.session;
  }

  async getChat(chatId: string): Promise<GetChatResponse> {
    return this.request<GetChatResponse>(`/api/chat/${chatId}`);
  }

  async deleteSession(chatId: string): Promise<void> {
    await this.request(`/api/chat/${chatId}`, {
      method: "DELETE",
    });
  }
}

export const apiClient = new ApiClient();
