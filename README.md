# Clean Architecture Backend (NestJS + Prisma + Postgres) — Starter

Capas **Clean Architecture**: domain / application / interfaces / infrastructure  
Incluye **Auth JWT**, **Roles guard**, **Prisma ORM**, **Postgres**, **Redis**, **worker-stub** y **docker-compose**.

## Arranque rápido

```bash
# 1) Copia variables de entorno
cp .env.example .env

# 2) Levanta todo con Docker
docker compose -f deploy/docker-compose.yml up -d --build

# 3) Genera admin de prueba
curl -X POST http://localhost:3000/auth/seed-admin

# 4) Login
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json"   -d '{"email":"admin@example.com","password":"P4ssw0rd!"}'
# => { "accessToken": "..." }

# 5) Crear un reto (ADMIN)
TOKEN=... # pega el token
curl -X POST http://localhost:3000/challenges -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json"   -d '{"title":"Two Sum","description":"...","difficulty":"Easy","tags":["arrays"],"timeLimit":1500,"memoryLimit":256,"status":"published"}'

# 6) Listar retos
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/challenges
```

## Estructura

```
api/src
├─ domain/ (entities)
├─ application/ (ports, use-cases)
├─ interfaces/http (controllers, dto)
└─ infrastructure/
   ├─ db/prisma.service.ts
   ├─ repos/*.prisma.ts
   ├─ auth/jwt.guard.ts, roles.guard.ts
   └─ queue/redis.queue.adapter.ts
deploy/docker-compose.yml
worker-stub/
```

> Prisma está configurado con Postgres y migraciones automáticas en el entrypoint.


## Swagger & Health

- Swagger: `http://localhost:3000/docs`
- Health: `GET http://localhost:3000/health` (verifica Postgres y Redis)
