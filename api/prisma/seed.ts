import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const email = 'admin@example.com';
  const exists = await prisma.user.findUnique({ where: { email } });
  if (!exists) {
    const passwordHash = await bcrypt.hash('P4ssw0rd!', 10);
    await prisma.user.create({
      data: { email, passwordHash, role: 'ADMIN' }
    });
    console.log('Seeded admin@example.com / P4ssw0rd!');
  } else {
    console.log('Admin already exists');
  }
}

main().finally(async () => await prisma.$disconnect());
