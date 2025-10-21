import { Module } from '@nestjs/common';
import { AuthModule } from './auth.module';
import { ChallengesModule } from './challenges.module';
import { HealthModule } from './health.module';

@Module({
  imports: [AuthModule, ChallengesModule, HealthModule],
})
export class AppModule {}
