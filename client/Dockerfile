# Dockerfile для React Native Expo приложения (Development) с Bun
FROM oven/bun:1-alpine

# Устанавливаем Node.js для совместимости с Expo (Bun + Node.js)
RUN apk add --no-cache nodejs npm

# Устанавливаем глобальные зависимости через npm (для Expo CLI)
RUN npm install -g @expo/cli @expo/ngrok

# Создаем рабочую директорию
WORKDIR /app

# Копируем package files
COPY package*.json ./
COPY bun.lockb* ./

# Устанавливаем зависимости через Bun (намного быстрее)
RUN bun install --frozen-lockfile

# Копируем исходный код
COPY . .

# Открываем порты для Expo
EXPOSE 8081 19000 19001 19002

# Создаем пользователя для безопасности
RUN addgroup -g 1001 -S nodejs
RUN adduser -S expo -u 1001

# Даем права на .expo директорию и node_modules
RUN mkdir -p /app/.expo && chown -R expo:nodejs /app
USER expo

# Запускаем Expo в development режиме через Bun
CMD ["bun", "run", "start"]