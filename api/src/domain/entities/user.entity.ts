export type UserRole = 'STUDENT' | 'ADMIN';

export class User {
  constructor(
    public readonly id: string,
    public email: string,
    public passwordHash: string,
    public role: UserRole,
  ) {}
}
