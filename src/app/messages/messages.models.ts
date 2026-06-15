export type ChatType = 'Personal' | 'Activity' | 'Business' | 'Marketplace' | 'Society';

export interface ChatMessage {
  id: string;
  sender: 'me' | 'them';
  text: string;
  createdAt: Date;
}

export interface ChatConversation {
  id: string;
  type: ChatType;
  title: string;
  avatarText: string;
  avatarColor: string;
  online: boolean;
  lastSeenAt?: Date;
  unreadCount: number;
  messages: ChatMessage[];
}

