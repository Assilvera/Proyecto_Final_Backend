import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/db/prisma.service';
import Redis from 'ioredis';

@Controller('health')
export class HealthController {
  private redis: Redis;
  constructor(private readonly prisma: PrismaService) {
    const host = process.env.REDIS_HOST || 'localhost';
    const port = Number(process.env.REDIS_PORT || 6379);
    this.redis = new Redis({ host, port });
  }

  @Get()
  async check() {
    // DB check
    await this.prisma.$queryRaw`SELECT 1`;
    // Redis check
    const pong = await this.redis.ping();

    return {
      ok: true,
      services: {
        postgres: 'up',
        redis: pong === 'PONG' ? 'up' : 'down'
      },
      timestamp: new Date().toISOString()
    };
  }
}
