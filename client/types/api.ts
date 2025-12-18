// Типы данных для приложения Maria AI

export interface Message {
  id: string;
  content: string; // изменено с text на content
  role: "USER" | "ASSISTANT"; // изменено с sender на role, соответствует бэкенду
  createdAt: Date; // изменено с timestamp на createdAt
  chatId: string; // добавлено для соответствия бэкенду
  aiModel?: string;
  tokens?: number;
  duration?: number;
  isRead?: boolean;
}

export interface Chat {
  id: string;
  title: string;
  lastMessage?: string; // сделано опциональным
  createdAt: Date; // изменено с timestamp на createdAt
  unreadCount?: number;
}
