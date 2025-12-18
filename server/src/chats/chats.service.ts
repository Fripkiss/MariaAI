import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService, Chat } from '../database/database.service';
import { CreateChatDto, UpdateChatDto } from './dto/chat.dto';

@Injectable()
export class ChatsService {
  constructor(private readonly database: DatabaseService) {}

  async createChat(createChatDto: CreateChatDto): Promise<Chat> {
    return this.database.createChat(createChatDto.title, createChatDto.userId);
  }

  async findAllChats(userId?: string): Promise<Chat[]> {
    return this.database.findAllChats(userId);
  }

  async findChatById(id: string): Promise<Chat> {
    const chat = await this.database.findChatById(id);
    if (!chat) {
      throw new NotFoundException(`Chat with ID ${id} not found`);
    }
    return chat;
  }

  async updateChat(id: string, updateChatDto: UpdateChatDto): Promise<Chat> {
    const existingChat = await this.database.findChatById(id);
    if (!existingChat) {
      throw new NotFoundException(`Chat with ID ${id} not found`);
    }

    return this.database.updateChat(id, updateChatDto.title!);
  }

  async deleteChat(id: string): Promise<void> {
    const existingChat = await this.database.findChatById(id);
    if (!existingChat) {
      throw new NotFoundException(`Chat with ID ${id} not found`);
    }

    await this.database.deleteChat(id);
  }
}