
import type { Conversation, Message } from "../types";

export const mockMessages: Message[] = [
  {
    id: "m1",
    role: "assistant",
    content: "Hello! How can I help you today?",
    timestamp: "10:30 AM",
  },
  {
    id: "m2",
    role: "user",
    content: "Can you help me plan a trip to Paris?",
    timestamp: "10:31 AM",
  },
  {
    id: "m3",
    role: "assistant",
    content:
      "Of course! I can help you plan your trip. When are you thinking of travelling?",
    timestamp: "10:31 AM",
  },
];

export const mockConversations: Conversation[] = [
  {
    id: "c1",
    title: "Planning a trip to Paris",
    updatedAt: "10:31 AM",
    messages: mockMessages,
  },
  {
    id: "c2",
    title: "Understanding machine learning",
    updatedAt: "Yesterday",
    messages: [],
  },
  {
    id: "c3",
    title: "Ideas for a weekend project",
    updatedAt: "Dec 9",
    messages: [],
  },
  {
    id: "c4",
    title: "Daily productivity planning",
    updatedAt: "Dec 8",
    messages: [],
  },
];
