import { IUserRepo } from '../../application/ports/user.repo';
import { User } from '../../domain/entities/user.entity';

const users = new Map<string, User>();

export class UserRepoMemory implements IUserRepo {
  async findByEmail(email: string): Promise<User | null> {
    for (const u of users.values()) {
      if (u.email === email) return u;
    }
    return null;
  }
  async create(user: User): Promise<User> {
    users.set(user.id, user);
    return user;
  }
  static _seed(user: User) {
    users.set(user.id, user);
  }
}
