
export interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export interface UserProfile {
  edadMeses: number;
  alergias: string;
}
