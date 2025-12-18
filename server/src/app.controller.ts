import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('health')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Get welcome message' })
  @ApiResponse({ status: 200, description: 'Returns welcome message' })
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  @ApiOperation({ summary: 'Health check endpoint' })
  @ApiResponse({
    status: 200,
    description: 'Returns health status of all services',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'string', example: 'healthy' },
        database: { type: 'boolean', example: true },
        ai: { type: 'boolean', example: true },
        timestamp: { type: 'string', example: '2025-10-20T12:00:00.000Z' },
        uptime: { type: 'number', example: 123.45 },
      },
    },
  })
  async healthCheck() {
    const health = await this.appService.getHealth();
    return {
      ...health,
      uptime: process.uptime(),
    };
  }
}
