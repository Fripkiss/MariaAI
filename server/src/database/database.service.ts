import {
  Injectable,
  Logger,
  OnModuleInit,
  OnModuleDestroy,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool, PoolClient } from 'pg';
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
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(DatabaseService.name);
  private pool: Pool;

  constructor(private readonly configService: ConfigService) {
    this.pool = new Pool({
      user: 'postgres',
      host: 'localhost',
      database: 'mariaai',
      password: 'password',
      port: 5432,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });
  }

  async onModuleInit() {
    try {
      const client = await this.pool.connect();
      await client.query('SELECT NOW()');
      client.release();
      this.logger.log('Successfully connected to PostgreSQL database');
    } catch (error) {
      this.logger.error('Failed to connect to database:', error.message);
      throw error;
    }
  }

  async onModuleDestroy() {
    await this.pool.end();
  }

  private generateId(): string {
    return cuid();
  }

  // Chat methods
  async createChat(title: string, userId?: string): Promise<Chat> {
    const id = this.generateId();
    const now = new Date();

    const query = `
      INSERT INTO chats (id, title, "userId", "createdAt", "updatedAt")
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;

    const result = await this.pool.query(query, [id, title, userId, now, now]);
    return result.rows[0];
  }

  async findAllChats(userId?: string): Promise<Chat[]> {
    let query = `
      SELECT c.*, 
             COUNT(m.id) as message_count,
             MAX(m."createdAt") as last_message_at
      FROM chats c
      LEFT JOIN messages m ON c.id = m."chatId"
    `;

    const params: any[] = [];

    if (userId) {
      query += ' WHERE c."userId" = $1';
      params.push(userId);
    }

    query += `
      GROUP BY c.id, c.title, c."userId", c."createdAt", c."updatedAt"
      ORDER BY COALESCE(MAX(m."createdAt"), c."updatedAt") DESC
    `;

    const result = await this.pool.query(query, params);
    return result.rows;
  }

  async findChatById(id: string): Promise<Chat | null> {
    const query = 'SELECT * FROM chats WHERE id = $1';
    const result = await this.pool.query(query, [id]);
    return result.rows[0] || null;
  }

  async updateChat(id: string, title: string): Promise<Chat> {
    const now = new Date();
    const query = `
      UPDATE chats 
      SET title = $2, "updatedAt" = $3
      WHERE id = $1
      RETURNING *
    `;

    const result = await this.pool.query(query, [id, title, now]);
    return result.rows[0];
  }

  async deleteChat(id: string): Promise<void> {
    // Сначала удаляем все сообщения чата
    await this.pool.query('DELETE FROM messages WHERE "chatId" = $1', [id]);
    // Затем сам чат
    await this.pool.query('DELETE FROM chats WHERE id = $1', [id]);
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

    const query = `
      INSERT INTO messages (id, "chatId", role, content, "createdAt", "aiModel", tokens, duration)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
    `;

    const result = await this.pool.query(query, [
      id,
      chatId,
      role,
      content,
      now,
      aiModel,
      tokens,
      duration,
    ]);

    // Обновляем время последнего обновления чата
    await this.pool.query('UPDATE chats SET "updatedAt" = $1 WHERE id = $2', [
      now,
      chatId,
    ]);

    return result.rows[0];
  }

  async findMessagesByChatId(chatId: string): Promise<Message[]> {
    const query = `
      SELECT * FROM messages 
      WHERE "chatId" = $1 
      ORDER BY "createdAt" ASC
    `;

    const result = await this.pool.query(query, [chatId]);
    return result.rows;
  }

  async deleteMessage(id: string): Promise<void> {
    await this.pool.query('DELETE FROM messages WHERE id = $1', [id]);
  }

  // Utility methods
  async healthCheck(): Promise<boolean> {
    try {
      await this.pool.query('SELECT 1');
      return true;
    } catch (error) {
      this.logger.error('Database health check failed:', error.message);
      return false;
    }
  }

  async getChatWithMessages(
    chatId: string,
  ): Promise<{ chat: Chat; messages: Message[] } | null> {
    const chat = await this.findChatById(chatId);
    if (!chat) return null;

    const messages = await this.findMessagesByChatId(chatId);
    return { chat, messages };
  }
}
