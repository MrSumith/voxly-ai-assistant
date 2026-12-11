
export type VoiceStatus =
  | "idle"
  | "listening"
  | "processing"
  | "speaking";

export type RecordingStatus =
  | "inactive"
  | "recording"
  | "stopped";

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

export interface RecordingResult {
  blob: Blob;
  mimeType: string;
  durationMs: number;
  sizeBytes: number;
}

export interface AudioRecorderState {
  status: RecordingStatus;
  durationMs: number;
  audioBlob: Blob | null;
  error: string | null;
}
