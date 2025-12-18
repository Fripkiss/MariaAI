import { IsString, IsNotEmpty, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum MessageRole {
  USER = 'USER',
  ASSISTANT = 'ASSISTANT',
}

export class CreateMessageDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The chat ID where the message belongs',
    example: 'chat_clk123abc',
  })
  chatId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The content of the message',
    example: 'Привет, как дела?',
  })
  content: string;

  @IsEnum(MessageRole)
  @IsOptional()
  @ApiProperty({
    description: 'The role of the message sender',
    enum: MessageRole,
    example: MessageRole.USER,
    required: false,
  })
  role?: MessageRole = MessageRole.USER;
}

export class SendMessageDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The content of the user message to send to AI',
    example: 'Расскажи мне о квантовой физике',
  })
  content: string;
}
