export interface ChatSession {
  id: string;
  userId: string;
  title: string | null;
  createdAt: Date;
  updatedAt: Date;
  _count?: {
    messages: number;
  };
}

export interface Message {
  id: string;
  chatId: string;
  userId: string;
  content: string;
  response: string | null;
  role: "USER" | "ASSISTANT" | "SYSTEM";
  createdAt: Date;
}

export interface CreateChatRequest {
  message: string;
  chatId?: string;
}

export interface CreateChatResponse {
  chatId: string;
  message: Message;
  response: string;
}

export interface CreateSessionRequest {
  title?: string;
}

export interface CreateSessionResponse {
  session: ChatSession;
}

export interface GetSessionsResponse {
  sessions: ChatSession[];
}

export interface GetChatResponse {
  messages: Message[];
  session: ChatSession;
}

export interface ApiError {
  error: string;
  code?: string;
  details?: any;
}
