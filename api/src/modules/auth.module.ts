import { Module } from '@nestjs/common';
import { AuthController } from '../interfaces/http/controllers/auth.controller';
import { PrismaModule } from './prisma.module';
import { PrismaService } from '../infrastructure/db/prisma.service';
import { UserRepoPrisma } from '../infrastructure/repos/user.repo.prisma';

@Module({
  imports: [PrismaModule],
  controllers: [AuthController],
  providers: [
    PrismaService,
    {
      provide: 'UserRepo',
      useFactory: (prisma: PrismaService) => new UserRepoPrisma(prisma),
      inject: [PrismaService],
    },
  ],
  exports: ['UserRepo'],
})
export class AuthModule {}
