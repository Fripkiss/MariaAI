import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { MessagesController } from './messages.controller';
import { MessagesService } from './messages.service';
import { AiService } from '../ai/ai.service';

@Module({
  imports: [HttpModule],
  controllers: [MessagesController],
  providers: [MessagesService, AiService],
  exports: [MessagesService],
})
export class MessagesModule {}
