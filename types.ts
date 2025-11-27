export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface UserProfile {
  edadMeses: number;
  alergias: string;
}

export interface ChatSession {
  id: string;
  date: string; // ISO string
  preview: string;
  messages: Message[];
}
