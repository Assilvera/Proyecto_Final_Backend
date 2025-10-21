import { Challenge } from '../../domain/entities/challenge.entity';

export interface IChallengeRepo {
  create(challenge: Challenge): Promise<Challenge>;
  findAll(): Promise<Challenge[]>;
  findById(id: string): Promise<Challenge | null>;
  update(challenge: Challenge): Promise<Challenge>;
  delete(id: string): Promise<void>;
}
