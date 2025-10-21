import { Body, Controller, Delete, Get, Inject, Param, Post, Put, UseGuards, Req } from '@nestjs/common';
import { CreateChallengeDto } from '../dto/create-challenge.dto';
import { Challenge } from '../../../domain/entities/challenge.entity';
import { JwtAuthGuard } from '../../../infrastructure/auth/jwt.guard';
import { RolesGuard } from '../../../infrastructure/auth/roles.guard';

@Controller('challenges')
export class ChallengesController {
  constructor(
    @Inject('ChallengeRepo') private readonly repo: any,
    @Inject('CreateChallengeUC') private readonly createUC: any,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async list(@Req() req: any): Promise<Challenge[]> {
    const role = req?.user?.role;
    const list: Challenge[] = await this.repo.findAll();
    if (role === 'STUDENT') {
      // STUDENT only sees published challenges
      return list.filter(ch => ch.status === 'published');
    }
    // ADMIN (and others) see all
    return list;
  }

  @UseGuards(JwtAuthGuard, new RolesGuard(['ADMIN']))
  @Post()
  async create(@Body() dto: CreateChallengeDto): Promise<Challenge> {
    return this.createUC.execute(dto as any);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async get(@Param('id') id: string): Promise<Challenge | null> {
    return this.repo.findById(id);
  }

  @UseGuards(JwtAuthGuard, new RolesGuard(['ADMIN']))
  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: CreateChallengeDto): Promise<Challenge> {
    const current = await this.repo.findById(id);
    if (!current) throw new Error('Not found');
    const updated = new Challenge(
      id,
      dto.title, dto.description, dto.difficulty, dto.tags ?? [],
      dto.timeLimit, dto.memoryLimit, dto.status
    );
    return this.repo.update(updated);
  }

  @UseGuards(JwtAuthGuard, new RolesGuard(['ADMIN']))
  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
