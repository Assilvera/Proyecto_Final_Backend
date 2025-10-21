import { Challenge } from '../../domain/entities/challenge.entity';
import { User } from '../../domain/entities/user.entity';

export const db = {
  users: new Map<string, User>(),
  challenges: new Map<string, Challenge>(),
};
