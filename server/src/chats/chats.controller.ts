import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBody,
} from '@nestjs/swagger';
import { ChatsService } from './chats.service';
import { CreateChatDto, UpdateChatDto } from './dto/chat.dto';

@ApiTags('chats')
@Controller('chats')
export class ChatsController {
  constructor(private readonly chatsService: ChatsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new chat' })
  @ApiResponse({
    status: 201,
    description: 'Chat created successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', example: 'chat_clk123abc' },
        title: { type: 'string', example: 'Мой первый чат' },
        userId: { type: 'string', example: 'user_123', nullable: true },
        createdAt: { type: 'string', example: '2025-10-20T12:00:00.000Z' },
        updatedAt: { type: 'string', example: '2025-10-20T12:00:00.000Z' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Bad request - invalid input' })
  async createChat(@Body() createChatDto: CreateChatDto) {
    return this.chatsService.createChat(createChatDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all chats' })
  @ApiQuery({
    name: 'userId',
    required: false,
    description: 'Filter chats by user ID',
    example: 'user_123',
  })
  @ApiResponse({
    status: 200,
    description: 'List of chats',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          userId: { type: 'string', nullable: true },
          createdAt: { type: 'string' },
          updatedAt: { type: 'string' },
        },
      },
    },
  })
  async findAllChats(@Query('userId') userId?: string) {
    return this.chatsService.findAllChats(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get chat by ID' })
  @ApiParam({ name: 'id', description: 'Chat ID', example: 'chat_clk123abc' })
  @ApiResponse({
    status: 200,
    description: 'Chat found',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string' },
        title: { type: 'string' },
        userId: { type: 'string', nullable: true },
        createdAt: { type: 'string' },
        updatedAt: { type: 'string' },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Chat not found' })
  async findChatById(@Param('id') id: string) {
    return this.chatsService.findChatById(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update chat title' })
  @ApiParam({ name: 'id', description: 'Chat ID', example: 'chat_clk123abc' })
  @ApiResponse({ status: 200, description: 'Chat updated successfully' })
  @ApiResponse({ status: 404, description: 'Chat not found' })
  @ApiResponse({ status: 400, description: 'Bad request - invalid input' })
  async updateChat(
    @Param('id') id: string,
    @Body() updateChatDto: UpdateChatDto,
  ) {
    return this.chatsService.updateChat(id, updateChatDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete chat and all its messages' })
  @ApiParam({ name: 'id', description: 'Chat ID', example: 'chat_clk123abc' })
  @ApiResponse({ status: 204, description: 'Chat deleted successfully' })
  @ApiResponse({ status: 404, description: 'Chat not found' })
  async deleteChat(@Param('id') id: string) {
    await this.chatsService.deleteChat(id);
  }
}
