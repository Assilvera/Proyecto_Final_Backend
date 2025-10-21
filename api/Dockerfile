FROM node:20-alpine AS builder
WORKDIR /app
RUN apk add --no-cache openssl
COPY package*.json ./
COPY tsconfig*.json nest-cli.json ./
COPY prisma ./prisma
RUN npm install --no-audit --no-fund
RUN npx prisma generate
COPY src ./src
RUN npm run build

FROM node:20-alpine
WORKDIR /app
RUN apk add --no-cache openssl netcat-openbsd
ENV NODE_ENV=production
COPY package*.json ./
COPY --from=builder /app/prisma ./prisma
RUN npm install --omit=dev --no-audit --no-fund
COPY --from=builder /app/node_modules/.prisma /app/node_modules/.prisma
COPY --from=builder /app/node_modules/@prisma /app/node_modules/@prisma
COPY --from=builder /app/dist ./dist
COPY entrypoint.sh ./entrypoint.sh

# 🔧 Parchea la ruta y asegura permisos
RUN sed -i 's#dist/main.js#dist/src/main.js#' entrypoint.sh && chmod +x entrypoint.sh

EXPOSE 3000
# Usar sh garantiza ejecución aunque no tenga bit ejecutable por host/CRLF
CMD ["sh", "./entrypoint.sh"]

