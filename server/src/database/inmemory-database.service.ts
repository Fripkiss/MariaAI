import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import cuid from 'cuid';

export interface Chat {
  id: string;
  title: string;
  userId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  chatId: string;
  role: 'USER' | 'ASSISTANT';
  content: string;
  createdAt: Date;
  aiModel?: string;
  tokens?: number;
  duration?: number;
}

@Injectable()
export class InMemoryDatabaseService implements OnModuleInit {
  private readonly logger = new Logger(InMemoryDatabaseService.name);

  // In-memory хранилище
  private chats: Map<string, Chat> = new Map();
  private messages: Map<string, Message> = new Map();

  constructor(private readonly configService: ConfigService) {}

  async onModuleInit() {
    this.logger.log('In-memory database initialized');
  }

  private generateId(): string {
    return cuid();
  }

  // Chat methods
  async createChat(title: string, userId?: string): Promise<Chat> {
    const id = this.generateId();
    const now = new Date();

    const chat: Chat = {
      id,
      title,
      userId,
      createdAt: now,
      updatedAt: now,
    };

    this.chats.set(id, chat);
    this.logger.log(`Created chat: ${id}`);
    return chat;
  }

  async findAllChats(userId?: string): Promise<Chat[]> {
    const allChats = Array.from(this.chats.values());

    let filteredChats = allChats;
    if (userId) {
      filteredChats = allChats.filter((chat) => chat.userId === userId);
    }

    // Сортируем по дате обновления (новые сначала)
    return filteredChats.sort(
      (a, b) => b.updatedAt.getTime() - a.updatedAt.getTime(),
    );
  }

  async findChatById(id: string): Promise<Chat | null> {
    return this.chats.get(id) || null;
  }

  async updateChat(id: string, title: string): Promise<Chat> {
    const chat = this.chats.get(id);
    if (!chat) {
      throw new Error(`Chat with id ${id} not found`);
    }

    const updatedChat: Chat = {
      ...chat,
      title,
      updatedAt: new Date(),
    };

    this.chats.set(id, updatedChat);
    this.logger.log(`Updated chat: ${id}`);
    return updatedChat;
  }

  async deleteChat(id: string): Promise<void> {
    // Удаляем все сообщения чата
    const chatMessages = Array.from(this.messages.values()).filter(
      (msg) => msg.chatId === id,
    );

    chatMessages.forEach((msg) => this.messages.delete(msg.id));

    // Удаляем сам чат
    this.chats.delete(id);
    this.logger.log(`Deleted chat: ${id} and ${chatMessages.length} messages`);
  }

  // Message methods
  async createMessage(
    chatId: string,
    content: string,
    role: 'USER' | 'ASSISTANT',
    aiModel?: string,
    tokens?: number,
    duration?: number,
  ): Promise<Message> {
    const id = this.generateId();
    const now = new Date();

    const message: Message = {
      id,
      chatId,
      role,
      content,
      createdAt: now,
      aiModel,
      tokens,
      duration,
    };

    this.messages.set(id, message);

    // Обновляем время последнего обновления чата
    const chat = this.chats.get(chatId);
    if (chat) {
      chat.updatedAt = now;
      this.chats.set(chatId, chat);
    }

    this.logger.log(`Created message: ${id} in chat: ${chatId}`);
    return message;
  }

  async findMessagesByChatId(chatId: string): Promise<Message[]> {
    const chatMessages = Array.from(this.messages.values()).filter(
      (msg) => msg.chatId === chatId,
    );

    // Сортируем по дате создания (старые сначала)
    return chatMessages.sort(
      (a, b) => a.createdAt.getTime() - b.createdAt.getTime(),
    );
  }

  async deleteMessage(id: string): Promise<void> {
    this.messages.delete(id);
    this.logger.log(`Deleted message: ${id}`);
  }

  // Utility methods
  async healthCheck(): Promise<boolean> {
    // In-memory база всегда доступна
    return true;
  }

  async getChatWithMessages(
    chatId: string,
  ): Promise<{ chat: Chat; messages: Message[] } | null> {
    const chat = await this.findChatById(chatId);
    if (!chat) return null;

    const messages = await this.findMessagesByChatId(chatId);
    return { chat, messages };
  }

  // Utility для отладки
  getStats() {
    return {
      chats: this.chats.size,
      messages: this.messages.size,
      timestamp: new Date().toISOString(),
    };
  }
}
