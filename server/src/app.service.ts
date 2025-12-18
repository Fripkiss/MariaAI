import { Injectable } from '@nestjs/common';
import { DatabaseService } from './database/database.service';
import { AiService } from './ai/ai.service';

@Injectable()
export class AppService {
  constructor(
    private readonly database: DatabaseService,
    private readonly aiService: AiService,
  ) {}

  getHello(): string {
    return 'MariaAI Backend is running! 🤖';
  }

  async getHealth(): Promise<{
    status: string;
    database: boolean;
    ai: boolean;
    timestamp: string;
  }> {
    const dbHealth = await this.database.healthCheck();
    const aiHealth = await this.aiService.checkHealth();

    return {
      status: dbHealth && aiHealth ? 'healthy' : 'unhealthy',
      database: dbHealth,
      ai: aiHealth,
      timestamp: new Date().toISOString(),
    };
  }
}
