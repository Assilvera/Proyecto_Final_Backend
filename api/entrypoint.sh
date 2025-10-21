#!/bin/sh
set -e

POSTGRES_HOST=${POSTGRES_HOST:-postgres}
POSTGRES_PORT=${POSTGRES_PORT:-5432}

echo "[entrypoint] Waiting for postgres at ${POSTGRES_HOST}:${POSTGRES_PORT} ..."
# wait loop with timeout (avoid infinite hang)
MAX_ATTEMPTS=60
COUNT=0
until nc -z "${POSTGRES_HOST}" "${POSTGRES_PORT}"; do
  COUNT=$((COUNT + 1))
  if [ "$COUNT" -ge "$MAX_ATTEMPTS" ]; then
    echo "[entrypoint] Timeout waiting for Postgres after ${MAX_ATTEMPTS} attempts"
    exit 1
  fi
  sleep 1
done

echo "[entrypoint] Running prisma migrate deploy..."
npx prisma migrate deploy

echo "[entrypoint] Starting API..."
node dist/main.js
