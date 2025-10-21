import { IChallengeRepo } from '../../application/ports/challenge.repo';
import { Challenge } from '../../domain/entities/challenge.entity';
import { db } from '../db/memory.store';

export class ChallengeRepoMemory implements IChallengeRepo {
  async create(ch: Challenge): Promise<Challenge> {
    db.challenges.set(ch.id, ch);
    return ch;
  }
  async findAll(): Promise<Challenge[]> {
    return Array.from(db.challenges.values());
  }
  async findById(id: string): Promise<Challenge | null> {
    return db.challenges.get(id) ?? null;
  }
  async update(ch: Challenge): Promise<Challenge> {
    db.challenges.set(ch.id, ch);
    return ch;
  }
  async delete(id: string): Promise<void> {
    db.challenges.delete(id);
  }
}
