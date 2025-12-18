import { IsString, IsOptional, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateChatDto {
  @ApiProperty({
    description: 'Chat title',
    example: 'Мой первый чат с AI',
    minLength: 1,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  title: string;

  @ApiPropertyOptional({
    description: 'User ID who owns this chat',
    example: 'user_123',
  })
  @IsString()
  @IsOptional()
  userId?: string;
}

export class UpdateChatDto {
  @ApiPropertyOptional({
    description: 'New chat title',
    example: 'Обновленное название чата',
    minLength: 1,
  })
  @IsString()
  @IsOptional()
  @MinLength(1)
  title?: string;
}
