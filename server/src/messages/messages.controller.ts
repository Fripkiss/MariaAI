import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { MessagesService } from './messages.service';
import { CreateMessageDto, SendMessageDto } from './dto/message.dto';

@ApiTags('messages')
@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new message' })
  @ApiResponse({
    status: 201,
    description: 'Message created successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', example: 'msg_clk123abc' },
        chatId: { type: 'string', example: 'chat_clk123abc' },
        content: { type: 'string', example: 'Привет, как дела?' },
        type: { type: 'string', enum: ['user', 'ai'], example: 'user' },
        createdAt: { type: 'string', example: '2025-10-20T12:00:00.000Z' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Bad request - invalid input' })
  @ApiResponse({ status: 404, description: 'Chat not found' })
  async createMessage(@Body() createMessageDto: CreateMessageDto) {
    return this.messagesService.createMessage(createMessageDto);
  }

  @Post('send/:chatId')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Send message to AI and get response' })
  @ApiParam({
    name: 'chatId',
    description: 'Chat ID',
    example: 'chat_clk123abc',
  })
  @ApiResponse({
    status: 201,
    description: 'Message sent and AI response received',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          chatId: { type: 'string' },
          content: { type: 'string' },
          type: { type: 'string', enum: ['user', 'ai'] },
          createdAt: { type: 'string' },
        },
      },
      example: [
        {
          id: 'msg_clk123abc',
          chatId: 'chat_clk123abc',
          content: 'Привет!',
          type: 'user',
          createdAt: '2025-10-20T12:00:00.000Z',
        },
        {
          id: 'msg_clk123def',
          chatId: 'chat_clk123abc',
          content: 'Привет! Как дела?',
          type: 'ai',
          createdAt: '2025-10-20T12:00:01.000Z',
        },
      ],
    },
  })
  @ApiResponse({ status: 404, description: 'Chat not found' })
  @ApiResponse({ status: 500, description: 'AI service error' })
  async sendMessage(
    @Param('chatId') chatId: string,
    @Body() sendMessageDto: SendMessageDto,
  ) {
    return this.messagesService.sendMessage(chatId, sendMessageDto);
  }

  @Get('chat/:chatId')
  @ApiOperation({ summary: 'Get all messages from a chat' })
  @ApiParam({
    name: 'chatId',
    description: 'Chat ID',
    example: 'chat_clk123abc',
  })
  @ApiResponse({
    status: 200,
    description: 'Messages retrieved successfully',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          chatId: { type: 'string' },
          content: { type: 'string' },
          type: { type: 'string', enum: ['user', 'ai'] },
          createdAt: { type: 'string' },
        },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Chat not found' })
  async findMessagesByChat(@Param('chatId') chatId: string) {
    return this.messagesService.findMessagesByChatId(chatId);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a message' })
  @ApiParam({ name: 'id', description: 'Message ID', example: 'msg_clk123abc' })
  @ApiResponse({ status: 204, description: 'Message deleted successfully' })
  @ApiResponse({ status: 404, description: 'Message not found' })
  async deleteMessage(@Param('id') id: string) {
    await this.messagesService.deleteMessage(id);
  }
}
