import { Body, Controller, Inject, Post } from '@nestjs/common';
import { LoginDto } from '../dto/login.dto';
import { RegisterDto } from '../dto/register.dto';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { User } from '../../../domain/entities/user.entity';

@Controller('auth')
export class AuthController {
  constructor(@Inject('UserRepo') private readonly users: any) {}

  @Post('register')
  async register(@Body() dto: RegisterDto) {
    const existing = await this.users.findByEmail(dto.email);
    if (existing) throw new Error('Email already registered');
    const hash = await bcrypt.hash(dto.password, 10);
    const user = new User(crypto.randomUUID(), dto.email, hash, dto.role ?? 'STUDENT');
    await this.users.create(user);
    return { id: user.id, email: user.email, role: user.role };
  }

  @Post('login')
  async login(@Body() dto: LoginDto) {
    const user = await this.users.findByEmail(dto.email);
    if (!user) throw new Error('Invalid credentials');
    const ok = await bcrypt.compare(dto.password, user.passwordHash);
    if (!ok) throw new Error('Invalid credentials');
    const token = (jwt as any).sign(
      { sub: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'supersecret',
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    );
    return { accessToken: token };
  }

  // Seed admin into the real DB
  @Post('seed-admin')
  async seedAdmin() {
    const email = 'admin@example.com';
    const existing = await this.users.findByEmail(email);
    if (!existing) {
      const hash = await bcrypt.hash('P4ssw0rd!', 10);
      const admin = new User(crypto.randomUUID(), email, hash, 'ADMIN');
      await this.users.create(admin);
    }
    return { ok: true, email, password: 'P4ssw0rd!' };
  }
}
