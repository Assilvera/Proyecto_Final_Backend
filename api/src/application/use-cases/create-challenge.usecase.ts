import { IChallengeRepo } from '../ports/challenge.repo';
import { Challenge } from '../../domain/entities/challenge.entity';

export class CreateChallengeUseCase {
  constructor(private readonly repo: IChallengeRepo) {}
  async execute(input: Omit<Challenge, 'id'>): Promise<Challenge> {
    const id = crypto.randomUUID();
    const entity = new Challenge(
      id,
      input.title,
      input.description,
      input.difficulty,
      input.tags ?? [],
      input.timeLimit,
      input.memoryLimit,
      input.status,
    );
    return this.repo.create(entity);
  }
}
