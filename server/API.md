# MariaAI Backend API

## 🚀 Запуск бэкенда

### Требования:

- Node.js 18+
- PostgreSQL (через Docker)
- AI модель Qwen (http://localhost:11434)

### Установка:

```bash
cd server
npm install
docker-compose up -d  # Запуск PostgreSQL
npm run start:dev     # Запуск в режиме разработки
```

### Проверка здоровья:

```bash
curl http://localhost:3000/api/health
```

## 📚 API Эндпоинты

### Base URL: `http://localhost:3000/api`

### 🗨️ Чаты (Chats)

#### Создать новый чат

```http
POST /api/chats
Content-Type: application/json

{
  "title": "Мой первый чат",
  "userId": "optional-user-id"
}
```

#### Получить все чаты

```http
GET /api/chats?userId=optional-user-id
```

#### Получить чат по ID

```http
GET /api/chats/{chatId}
```

#### Обновить название чата

```http
PUT /api/chats/{chatId}
Content-Type: application/json

{
  "title": "Новое название чата"
}
```

#### Удалить чат

```http
DELETE /api/chats/{chatId}
```

### 💬 Сообщения (Messages)

#### Отправить сообщение и получить ответ от AI

```http
POST /api/messages/send/{chatId}
Content-Type: application/json

{
  "content": "Привет! Как дела?"
}
```

**Ответ:**

```json
{
  "userMessage": {
    "id": "msg_123",
    "content": "Привет! Как дела?",
    "role": "USER",
    "createdAt": "2025-10-20T12:00:00Z"
  },
  "aiResponse": {
    "id": "msg_124",
    "content": "Привет! У меня все отлично! Чем могу помочь?",
    "role": "ASSISTANT",
    "createdAt": "2025-10-20T12:00:05Z",
    "aiModel": "qwen2.5:7b",
    "tokens": 15,
    "duration": 1200
  }
}
```

#### Получить все сообщения чата

```http
GET /api/messages/chat/{chatId}
```

#### Создать сообщение вручную

```http
POST /api/messages
Content-Type: application/json

{
  "chatId": "chat_123",
  "content": "Сообщение",
  "role": "USER"
}
```

#### Удалить сообщение

```http
DELETE /api/messages/{messageId}
```

## 🤖 AI Integration

Бэкенд автоматически интегрируется с локально запущенной моделью Qwen:

- **URL**: http://localhost:11434
- **Модель**: qwen2.5:7b
- **Поддерживает**: Контекст до 4096 токенов

### Проверка AI сервиса:

```bash
curl http://localhost:3000/api/health
```

## 📊 Структура данных

### User

```typescript
{
  id: string
  name?: string
  email?: string
  createdAt: Date
  updatedAt: Date
}
```

### Chat

```typescript
{
  id: string
  title: string
  userId?: string
  createdAt: Date
  updatedAt: Date
  messages: Message[]
}
```

### Message

```typescript
{
  id: string
  chatId: string
  role: 'USER' | 'ASSISTANT'
  content: string
  createdAt: Date
  aiModel?: string    // Какая AI модель использовалась
  tokens?: number     // Количество токенов
  duration?: number   // Время ответа в мс
}
```

## 🔧 Конфигурация

### .env файл:

```bash
DATABASE_URL=postgresql://postgres:password@localhost:5432/mariaai?schema=public
PORT=3000
NODE_ENV=development
AI_API_URL=http://localhost:11434
AI_MODEL=qwen2.5:7b
JWT_SECRET=your-secret-key
```

## 🧪 Примеры использования

### 1. Создание чата и отправка сообщения:

```bash
# 1. Создать чат
CHAT_ID=$(curl -s -X POST http://localhost:3000/api/chats \
  -H "Content-Type: application/json" \
  -d '{"title": "Тестовый чат"}' | jq -r '.id')

# 2. Отправить сообщение
curl -X POST http://localhost:3000/api/messages/send/$CHAT_ID \
  -H "Content-Type: application/json" \
  -d '{"content": "Расскажи анекдот"}'
```

### 2. Получение всех чатов:

```bash
curl http://localhost:3000/api/chats | jq
```

### 3. Получение истории чата:

```bash
curl http://localhost:3000/api/messages/chat/$CHAT_ID | jq
```

## ⚠️ Известные проблемы

1. **Подключение к PostgreSQL**: Если возникают проблемы с подключением, перезапустите контейнер:

   ```bash
   docker-compose down -v
   docker-compose up -d
   ```

2. **AI модель недоступна**: Убедитесь, что Qwen модель запущена на порту 11434

3. **CORS ошибки**: Настроены для работы с фронтендом на любых портах

## 🎯 Следующие шаги

- [ ] Добавить аутентификацию пользователей
- [ ] Реализовать потоковые ответы (streaming)
- [ ] Добавить поддержку файлов/изображений
- [ ] Кэширование ответов
- [ ] Rate limiting
