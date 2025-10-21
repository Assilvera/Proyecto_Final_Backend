import { IUserRepo } from '../../application/ports/user.repo';
import { User } from '../../domain/entities/user.entity';
import { PrismaService } from '../db/prisma.service';

export class UserRepoPrisma implements IUserRepo {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string): Promise<User | null> {
    const u = await this.prisma.user.findUnique({ where: { email } });
    return u ? new User(u.id, u.email, u.passwordHash, u.role as any) : null;
  }

  async create(user: User): Promise<User> {
    const u = await this.prisma.user.create({
      data: {
        id: user.id,
        email: user.email,
        passwordHash: user.passwordHash,
        role: user.role as any
      }
    });
    return new User(u.id, u.email, u.passwordHash, u.role as any);
  }
}
