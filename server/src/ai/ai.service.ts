import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

export interface AIMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface AIResponse {
  message: {
    role: string;
    content: string;
  };
  done: boolean;
  total_duration?: number;
  load_duration?: number;
  prompt_eval_count?: number;
  prompt_eval_duration?: number;
  eval_count?: number;
  eval_duration?: number;
}

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private readonly aiApiUrl: string;
  private readonly aiModel: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly httpService: HttpService,
  ) {
    this.aiApiUrl =
      this.configService.get<string>('AI_API_URL') || 'http://localhost:11434';
    this.aiModel = this.configService.get<string>('AI_MODEL') || 'qwen2.5:7b';
  }

  async generateResponse(messages: AIMessage[]): Promise<{
    content: string;
    duration: number;
    tokens?: number;
  }> {
    const startTime = Date.now();

    try {
      this.logger.log(`Sending request to AI model: ${this.aiModel}`);

      const response = await firstValueFrom(
        this.httpService.post<AIResponse>(
          `${this.aiApiUrl}/api/chat`,
          {
            model: this.aiModel,
            messages,
            stream: false, // Отключаем потоковый режим
            options: {
              temperature: 0.7,
              num_ctx: 4096,
              top_p: 0.8,
              repeat_penalty: 1.1,
            },
          },
          {
            timeout: 120000, // 2 minutes timeout
          },
        ),
      );

      const duration = Date.now() - startTime;
      const aiResponse = response.data;

      this.logger.log(`AI response received in ${duration}ms`);

      return {
        content: aiResponse.message.content,
        duration,
        tokens: aiResponse.eval_count,
      };
    } catch (error) {
      const duration = Date.now() - startTime;
      this.logger.error(
        `AI request failed after ${duration}ms:`,
        error.message,
      );

      // Return a fallback response
      return {
        content:
          'Извините, произошла ошибка при обработке вашего запроса. Попробуйте еще раз.',
        duration,
      };
    }
  }

  async checkHealth(): Promise<boolean> {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.aiApiUrl}/api/tags`, { timeout: 5000 }),
      );

      const models = response.data.models || [];
      const isModelAvailable = models.some(
        (model: any) => model.name === this.aiModel,
      );

      this.logger.log(
        `AI service health check: ${isModelAvailable ? 'OK' : 'Model not found'}`,
      );
      return isModelAvailable;
    } catch (error) {
      this.logger.error('AI service health check failed:', error.message);
      return false;
    }
  }
}
