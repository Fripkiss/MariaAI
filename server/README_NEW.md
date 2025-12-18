# MariaAI Backend 🤖

NestJS бэкенд для AI чат-приложения с интеграцией Qwen модели.

## 🚀 Быстрый старт

### 1. Установка зависимостей

```bash
npm install
```

### 2. Запуск PostgreSQL

```bash
docker-compose up -d
```

### 3. Запуск бэкенда

```bash
npm run start:dev
```

### 4. Проверка работы

```bash
curl http://localhost:3000/api/health
```

## 📚 Документация API

Полную документацию API смотрите в [API.md](./API.md)

### Основные эндпоинты:

- `GET /api/health` - проверка здоровья
- `POST /api/chats` - создать чат
- `GET /api/chats` - получить все чаты
- `POST /api/messages/send/:chatId` - отправить сообщение и получить ответ от AI

## 🔧 Конфигурация

### База данных:

- **PostgreSQL** через Docker
- **Пользователь:** postgres
- **Пароль:** password
- **БД:** mariaai

### AI модель:

- **URL:** http://localhost:11434
- **Модель:** qwen2.5:7b
- ⚠️ **Требует запущенного AI сервера**

## 📊 Архитектура

```
├── src/
│   ├── chats/          # Управление чатами
│   ├── messages/       # Управление сообщениями
│   ├── ai/            # Интеграция с Qwen API
│   ├── prisma/        # База данных
│   └── main.ts        # Entry point
├── prisma/
│   └── schema.prisma  # Схема БД
└── docker-compose.yml # PostgreSQL
```

## 🧪 Тестирование

```bash
# Создать чат
curl -X POST http://localhost:3000/api/chats \
  -H "Content-Type: application/json" \
  -d '{"title": "Мой чат"}'

# Отправить сообщение
curl -X POST http://localhost:3000/api/messages/send/CHAT_ID \
  -H "Content-Type: application/json" \
  -d '{"content": "Привет!"}'
```

## 🛠️ Разработка

```bash
# Запуск в режиме разработки
npm run start:dev

# Генерация Prisma клиента
npx prisma generate

# Миграции БД
npx prisma migrate dev
```

## 📦 Стек технологий

- **NestJS** - фреймворк
- **Prisma** - ORM
- **PostgreSQL** - база данных
- **Qwen** - AI модель
- **TypeScript** - язык
- **Docker** - контейнеризация

## 🔗 Связанные проекты

- **AI Model:** `../ai-model/` - Qwen модель в Docker
- **Frontend:** `../client/` - React Native приложение

## 🐛 Устранение проблем

### PostgreSQL не подключается:

```bash
docker-compose down -v
docker-compose up -d
# Подождать 10-15 секунд
```

### AI модель недоступна:

```bash
cd ../ai-model
docker-compose up -d
# Проверить: curl http://localhost:11434/api/tags
```

### Порт занят:

```bash
# Изменить PORT в .env файле
PORT=3001
```
