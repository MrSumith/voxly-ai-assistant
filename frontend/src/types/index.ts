
export type VoiceStatus =
  | "idle"
  | "listening"
  | "processing"
  | "speaking";

export type MessageRole = "user" | "assistant";

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  title: string;
  updatedAt: string;
  messages: Message[];
}

export interface AssistantSettings {
  voiceOutputEnabled: boolean;
}
