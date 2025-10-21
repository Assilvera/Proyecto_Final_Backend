import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma.module';
import { HealthController } from '../interfaces/http/controllers/health.controller';

@Module({
  imports: [PrismaModule],
  controllers: [HealthController],
})
export class HealthModule {}
