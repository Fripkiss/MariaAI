import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService, Message } from '../database/database.service';
import { AiService } from '../ai/ai.service';
import { CreateMessageDto, SendMessageDto, MessageRole } from './dto/message.dto';

@Injectable()
export class MessagesService {
  constructor(
    private readonly database: DatabaseService,
    private readonly aiService: AiService,
  ) {}

  async createMessage(createMessageDto: CreateMessageDto): Promise<Message> {
    return this.database.createMessage(
      createMessageDto.chatId,
      createMessageDto.content,
      createMessageDto.role || MessageRole.USER,
    );
  }

  async sendMessage(chatId: string, sendMessageDto: SendMessageDto): Promise<{
    userMessage: Message;
    aiResponse: Message;
  }> {
    // Проверяем существование чата
    const chat = await this.database.findChatById(chatId);
    if (!chat) {
      throw new NotFoundException(`Chat with ID ${chatId} not found`);
    }

    // Создаем сообщение пользователя
    const userMessage = await this.database.createMessage(
      chatId,
      sendMessageDto.content,
      MessageRole.USER,
    );

    // Получаем историю сообщений для контекста
    const messages = await this.database.findMessagesByChatId(chatId);
    
    // Формируем контекст для AI
    const aiMessages = messages.map(msg => ({
      role: msg.role.toLowerCase() as 'user' | 'assistant',
      content: msg.content,
    }));

    // Получаем ответ от AI
    const aiResult = await this.aiService.generateResponse(aiMessages);

    // Сохраняем ответ AI
    const aiResponse = await this.database.createMessage(
      chatId,
      aiResult.content,
      MessageRole.ASSISTANT,
      'qwen2.5:7b', // AI модель
      aiResult.tokens,
      aiResult.duration,
    );

    return {
      userMessage,
      aiResponse,
    };
  }

  async findMessagesByChatId(chatId: string): Promise<Message[]> {
    // Проверяем существование чата
    const chat = await this.database.findChatById(chatId);
    if (!chat) {
      throw new NotFoundException(`Chat with ID ${chatId} not found`);
    }

    return this.database.findMessagesByChatId(chatId);
  }

  async deleteMessage(id: string): Promise<void> {
    await this.database.deleteMessage(id);
  }
}