import { IChallengeRepo } from '../../application/ports/challenge.repo';
import { Challenge as Domain } from '../../domain/entities/challenge.entity';
import { PrismaService } from '../db/prisma.service';

export class ChallengeRepoPrisma implements IChallengeRepo {
  constructor(private readonly prisma: PrismaService) {}

  async create(ch: Domain): Promise<Domain> {
    const created = await this.prisma.challenge.create({ data: {
      id: ch.id,
      title: ch.title,
      description: ch.description,
      difficulty: ch.difficulty as any,
      tags: ch.tags,
      timeLimit: ch.timeLimit,
      memoryLimit: ch.memoryLimit,
      status: ch.status as any,
    }});
    return this.map(created);
  }

  async findAll(): Promise<Domain[]> {
    const list = await this.prisma.challenge.findMany({ orderBy: { createdAt: 'desc' } });
    return list.map(this.map);
  }

  async findById(id: string): Promise<Domain | null> {
    const found = await this.prisma.challenge.findUnique({ where: { id } });
    return found ? this.map(found) : null;
  }

  async update(ch: Domain): Promise<Domain> {
    const updated = await this.prisma.challenge.update({
      where: { id: ch.id },
      data: {
        title: ch.title,
        description: ch.description,
        difficulty: ch.difficulty as any,
        tags: ch.tags,
        timeLimit: ch.timeLimit,
        memoryLimit: ch.memoryLimit,
        status: ch.status as any,
      },
    });
    return this.map(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.challenge.delete({ where: { id } });
  }

  private map = (r: any): Domain =>
    new Domain(r.id, r.title, r.description, r.difficulty, r.tags, r.timeLimit, r.memoryLimit, r.status);
}
