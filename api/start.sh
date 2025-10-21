#!/bin/sh
set -e
echo "[api] running prisma generate..."
npx prisma generate
echo "[api] running prisma migrate deploy..."
npx prisma migrate deploy
echo "[api] starting Nest app..."
node dist/main.js
