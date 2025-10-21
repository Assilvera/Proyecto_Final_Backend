FROM node:20-alpine

# 1️⃣ Establece el directorio de trabajo
WORKDIR /app

# 2️⃣ Copia los archivos de dependencias
COPY package*.json ./

# 3️⃣ Instala todas las dependencias (incluye dev para compilar)
RUN npm install --no-audit --no-fund

# 4️⃣ Copia el resto de archivos necesarios para build
COPY tsconfig*.json nest-cli.json ./
COPY prisma ./prisma
COPY src ./src

# 5️⃣ Genera Prisma client (si lo usas)
RUN npx prisma generate

# 6️⃣ Compila el proyecto NestJS (crea dist/)
RUN npm run build

# 7️⃣ Elimina dependencias dev y reinstala solo producción (opcional pero recomendado)
RUN npm prune --omit=dev

# 8️⃣ Comando de arranque
CMD ["node", "dist/src/main.js"]
