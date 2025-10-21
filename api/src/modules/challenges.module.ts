import { Module } from '@nestjs/common';
import { ChallengesController } from '../interfaces/http/controllers/challenges.controller';
import { PrismaModule } from './prisma.module';
import { PrismaService } from '../infrastructure/db/prisma.service';
import { ChallengeRepoPrisma } from '../infrastructure/repos/challenge.repo.prisma';
import { CreateChallengeUseCase } from '../application/use-cases/create-challenge.usecase';

@Module({
  imports: [PrismaModule],
  controllers: [ChallengesController],
  providers: [
    PrismaService,
    {
      provide: 'ChallengeRepo',
      useFactory: (prisma: PrismaService) => new ChallengeRepoPrisma(prisma),
      inject: [PrismaService],
    },
    {
      provide: 'CreateChallengeUC',
      useFactory: (/* DI */ repo: any) => new CreateChallengeUseCase(repo),
      inject: ['ChallengeRepo'],
    },
  ],
  exports: ['ChallengeRepo', 'CreateChallengeUC'],
})
export class ChallengesModule {}
