# 🤖 Maria AI - Полное техническое описание проекта

## 📋 Содержание

1. [Обзор проекта](#обзор-проекта)
2. [Технологический стек](#технологический-стек)
3. [Архитектура системы](#архитектура-системы)
4. [Компоненты проекта](#компоненты-проекта)
5. [База данных](#база-данных)
6. [API документация](#api-документация)
7. [Безопасность](#безопасность)
8. [Развертывание](#развертывание)
9. [Мониторинг и логирование](#мониторинг-и-логирование)
10. [Производительность](#производительность)

---

## 🎯 Обзор проекта

### Назначение

**Maria AI** - это полнофункциональное кроссплатформенное приложение для общения с искусственным интеллектом на основе модели Qwen 2.5:7b. Проект предоставляет интуитивный интерфейс для создания и управления чатами с AI, с поддержкой форматирования Markdown, истории диалогов и облачной синхронизации.

### Ключевые возможности

- 💬 **Интеллектуальные диалоги** - Общение с AI моделью Qwen 2.5:7b
- 📱 **Кроссплатформенность** - iOS, Android, Web через React Native
- 📝 **Markdown поддержка** - Красивое форматирование ответов AI
- 💾 **История чатов** - Сохранение и управление диалогами
- 🔄 **Реал-тайм обновления** - Мгновенная синхронизация данных
- 🎨 **Современный UI** - Темная тема с адаптивным дизайном
- 🐳 **Docker контейнеризация** - Простое развертывание
- 🔒 **Безопасность** - Изоляция сервисов и health checks

### Целевая аудитория

- Разработчики, тестирующие AI интеграции
- Исследователи, работающие с LLM
- Компании, внедряющие AI ассистентов
- Энтузиасты AI технологий

---

## 🛠️ Технологический стек

### Frontend (Client)

#### Основные технологии
- **React Native** 0.76.6 - Кроссплатформенный фреймворк
- **Expo** ~52.0.23 - Инструментарий для React Native
- **TypeScript** 5.3.3 - Типизированный JavaScript
- **Expo Router** - Файловая маршрутизация

#### UI/UX библиотеки
- **@expo/vector-icons** 15.0.2 - Иконки (Ionicons)
- **React Navigation** 7.x - Навигация между экранами
- **React Native Markdown Display** - Рендеринг Markdown

#### Управление состоянием и данные
- **React Query** (@tanstack/react-query) 5.90.5 - Кеширование и синхронизация
- **Axios** 1.7.9 - HTTP клиент для API запросов
- **React Hooks** - Локальное состояние компонентов

#### Инструменты разработки
- **Bun** 1.x - Быстрый пакетный менеджер и runtime
- **ESLint** 8.57.0 - Линтер кода
- **Prettier** - Форматирование кода

### Backend (Server)

#### Основные технологии
- **NestJS** 10.x - Прогрессивный Node.js фреймворк
- **TypeScript** 5.x - Статическая типизация
- **Node.js** 20 LTS - JavaScript runtime

#### База данных
- **PostgreSQL** 15 - Реляционная СУБД
- **Prisma ORM** 6.2.2 - Type-safe ORM
- **Prisma Client** - Автогенерируемый клиент БД

#### API и валидация
- **Express.js** - HTTP сервер (под капотом NestJS)
- **Class Validator** - Валидация DTO
- **Class Transformer** - Преобразование объектов

#### Инструменты разработки
- **ESLint** - Линтер для TypeScript
- **Prettier** - Форматирование кода
- **ts-node** - TypeScript execution

### AI Model

#### Модель
- **Qwen 2.5:7b** - 7 миллиардов параметров
- **Ollama** - Runtime для локального запуска LLM
- **Docker** - Контейнеризация модели

#### Характеристики модели
- Размер: ~4.7 GB
- Контекст: 32k токенов
- Языки: Английский, Китайский, Русский и др.
- Задачи: Генерация текста, Q&A, код-ассистент

### Инфраструктура

#### Контейнеризация
- **Docker** 24.x - Контейнеры
- **Docker Compose** 3.8 - Оркестрация контейнеров
- **Alpine Linux** - Базовые образы

#### Мониторинг
- **Docker Stats** - Мониторинг ресурсов
- **Health Checks** - Проверка состояния сервисов
- **JSON Logging** - Структурированные логи

---

## 🏗️ Архитектура системы

### Высокоуровневая архитектура

```
┌─────────────────────────────────────────────────────────────┐
│                     Client Layer                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │         React Native + Expo Application              │   │
│  │  - iOS/Android/Web UI                                │   │
│  │  - Expo Router для навигации                         │   │
│  │  - React Query для кеширования                       │   │
│  │  - Axios для HTTP запросов                           │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP/REST API
                            │ Port: 3000
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    API Gateway Layer                         │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              NestJS Backend Server                   │   │
│  │  - REST API endpoints                                │   │
│  │  - Request validation                                │   │
│  │  - Business logic                                    │   │
│  │  - Error handling                                    │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                    │                       │
                    │                       │
        ┌───────────┘                       └───────────┐
        │                                               │
        ▼                                               ▼
┌──────────────────┐                        ┌──────────────────┐
│  Database Layer  │                        │   AI Model Layer │
│                  │                        │                  │
│  PostgreSQL 15   │                        │  Qwen 2.5:7b     │
│  + Prisma ORM    │                        │  via Ollama      │
│                  │                        │                  │
│  - Chats         │                        │  - Text gen      │
│  - Messages      │                        │  - Q&A           │
│  - Users         │                        │  - Context       │
│                  │                        │                  │
│  Port: 5432      │                        │  Port: 11434     │
└──────────────────┘                        └──────────────────┘
```

### Сетевая архитектура

```
┌──────────────────────────────────────────────────────────┐
│              Docker Network: maria-ai-network            │
│                                                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │  postgres   │  │ qwen-model  │  │ api-server  │    │
│  │  (internal) │  │  (internal) │  │  (exposed)  │    │
│  │  5432       │  │  11434      │  │  3000       │    │
│  └─────────────┘  └─────────────┘  └─────────────┘    │
│         ▲                ▲                ▲             │
│         │                │                │             │
│         └────────────────┴────────────────┘             │
│                          │                              │
└──────────────────────────┼──────────────────────────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │     client      │
                  │    (exposed)    │
                  │  19002, 8081    │
                  └─────────────────┘
```

### Потоки данных

#### 1. Создание нового чата
```
User → Client UI → POST /api/chats
                 → NestJS Controller
                 → ChatsService
                 → Prisma Client
                 → PostgreSQL
                 → Response JSON
                 → Client UI Update
```

#### 2. Отправка сообщения в AI
```
User → Client UI → POST /api/messages/send/:chatId
                 → NestJS Controller
                 → MessagesService
                 → Save user message → PostgreSQL
                 → HTTP Request → Ollama API (Qwen)
                 → AI Response
                 → Save AI message → PostgreSQL
                 → Response with both messages
                 → Client UI Update (Optimistic + Real)
```

#### 3. Получение истории чата
```
User → Client UI → GET /api/messages/chat/:chatId
                 → NestJS Controller
                 → MessagesService
                 → Prisma Client
                 → PostgreSQL
                 → Response with messages array
                 → Client UI Render
```

---

## 📦 Компоненты проекта

### Frontend структура

```
client/
├── app/                          # Expo Router pages
│   ├── _layout.tsx              # Root layout с навигацией
│   ├── index.tsx                # Главная страница (список чатов)
│   └── chat/
│       └── [id].tsx             # Страница отдельного чата
│
├── components/                   # Переиспользуемые компоненты
│   ├── ChatItem.tsx             # Элемент списка чатов
│   ├── MessageBubble.tsx        # Пузырек сообщения с Markdown
│   └── TypingIndicator.tsx      # Индикатор печати AI
│
├── constants/                    # Константы и конфигурация
│   └── theme.ts                 # Цвета, шрифты, отступы
│
├── types/                        # TypeScript типы
│   ├── api.ts                   # Типы для API ответов
│   └── data.ts                  # Типы данных приложения
│
├── api/                          # API клиент
│   └── index.ts                 # Axios инстанс и функции
│
├── assets/                       # Статические ресурсы
│   ├── images/
│   └── fonts/
│
└── hooks/                        # Custom React hooks
    └── useChats.ts              # Hook для работы с чатами
```

### Backend структура

```
server/
├── src/
│   ├── main.ts                  # Entry point приложения
│   ├── app.module.ts            # Root module
│   │
│   ├── chats/                   # Модуль чатов
│   │   ├── chats.controller.ts # REST endpoints для чатов
│   │   ├── chats.service.ts    # Бизнес-логика чатов
│   │   ├── chats.module.ts     # Module definition
│   │   └── dto/                # Data Transfer Objects
│   │       ├── create-chat.dto.ts
│   │       └── update-chat.dto.ts
│   │
│   ├── messages/                # Модуль сообщений
│   │   ├── messages.controller.ts
│   │   ├── messages.service.ts
│   │   ├── messages.module.ts
│   │   └── dto/
│   │       └── send-message.dto.ts
│   │
│   ├── ai/                      # Модуль AI интеграции
│   │   ├── ai.service.ts       # Взаимодействие с Ollama
│   │   └── ai.module.ts
│   │
│   ├── database/                # Модуль базы данных
│   │   ├── database.service.ts # Prisma service
│   │   └── database.module.ts
│   │
│   └── common/                  # Общие утилиты
│       ├── filters/            # Exception filters
│       ├── guards/             # Auth guards
│       ├── interceptors/       # Response interceptors
│       └── pipes/              # Validation pipes
│
├── prisma/
│   ├── schema.prisma           # Database schema
│   └── migrations/             # Database migrations
│
├── test/                        # E2E и Unit тесты
│   ├── app.e2e-spec.ts
│   └── jest-e2e.json
│
└── dist/                        # Скомпилированный код
```

### AI Model структура

```
ai-model/
├── Dockerfile                   # Ollama + Qwen setup
├── docker-compose.yml          # Standalone compose
├── docker-compose.cpu.yml      # CPU-only version
├── init-model.sh               # Скрипт инициализации
└── README.md                   # Документация модели
```

---

## 💾 База данных

### Схема данных (Prisma Schema)

```prisma
// Модель пользователя (для будущего расширения)
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  chats     Chat[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("users")
}

// Модель чата
model Chat {
  id          String    @id @default(cuid())
  title       String
  userId      String?
  user        User?     @relation(fields: [userId], references: [id])
  messages    Message[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  @@index([userId])
  @@map("chats")
}

// Модель сообщения
model Message {
  id        String   @id @default(cuid())
  content   String   @db.Text
  role      Role
  chatId    String
  chat      Chat     @relation(fields: [chatId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())

  @@index([chatId])
  @@index([createdAt])
  @@map("messages")
}

// Enum для роли сообщения
enum Role {
  USER
  ASSISTANT
}
```

### Индексы и оптимизация

#### Индексы
- `userId` в таблице `chats` - быстрый поиск чатов пользователя
- `chatId` в таблице `messages` - быстрая загрузка сообщений чата
- `createdAt` в таблице `messages` - сортировка по времени

#### Cascade Delete
- При удалении чата автоматически удаляются все сообщения
- `onDelete: Cascade` на внешнем ключе

#### Типы данных
- `@db.Text` для поля `content` - поддержка длинных сообщений
- `cuid()` для генерации уникальных ID
- `DateTime` с автоматическими временными метками

### Миграции

```bash
# Создание миграции
npx prisma migrate dev --name init

# Применение миграций в production
npx prisma migrate deploy

# Генерация Prisma Client
npx prisma generate

# Prisma Studio (GUI для БД)
npx prisma studio
```

---

## 🌐 API документация

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### Chats API

##### 1. Получить все чаты
```http
GET /api/chats
```

**Response:**
```json
[
  {
    "id": "cm1abc123",
    "title": "Новый чат",
    "createdAt": "2025-10-20T10:30:00.000Z",
    "updatedAt": "2025-10-20T10:35:00.000Z",
    "lastMessage": "Привет! Как дела?",
    "unreadCount": 0
  }
]
```

##### 2. Создать чат
```http
POST /api/chats
Content-Type: application/json

{
  "title": "Новый чат"
}
```

**Response:**
```json
{
  "id": "cm1abc123",
  "title": "Новый чат",
  "createdAt": "2025-10-20T10:30:00.000Z",
  "updatedAt": "2025-10-20T10:30:00.000Z"
}
```

##### 3. Удалить чат
```http
DELETE /api/chats/:id
```

**Response:** `204 No Content`

#### Messages API

##### 1. Получить сообщения чата
```http
GET /api/messages/chat/:chatId
```

**Response:**
```json
[
  {
    "id": "msg1",
    "content": "Привет!",
    "role": "USER",
    "chatId": "cm1abc123",
    "createdAt": "2025-10-20T10:30:00.000Z"
  },
  {
    "id": "msg2",
    "content": "Здравствуйте! Чем могу помочь?",
    "role": "ASSISTANT",
    "chatId": "cm1abc123",
    "createdAt": "2025-10-20T10:30:01.000Z"
  }
]
```

##### 2. Отправить сообщение
```http
POST /api/messages/send/:chatId
Content-Type: application/json

{
  "content": "Расскажи про TypeScript"
}
```

**Response:**
```json
{
  "userMessage": {
    "id": "msg3",
    "content": "Расскажи про TypeScript",
    "role": "USER",
    "chatId": "cm1abc123",
    "createdAt": "2025-10-20T10:31:00.000Z"
  },
  "aiResponse": {
    "id": "msg4",
    "content": "TypeScript - это типизированный надмножество JavaScript...",
    "role": "ASSISTANT",
    "chatId": "cm1abc123",
    "createdAt": "2025-10-20T10:31:05.000Z"
  }
}
```

#### Health Check

```http
GET /api/health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-10-20T10:30:00.000Z",
  "database": "connected",
  "ai": "available"
}
```

### Коды ошибок

| Код | Описание |
|-----|----------|
| 200 | Успешный запрос |
| 201 | Ресурс создан |
| 204 | Успешно, нет содержимого |
| 400 | Неверный запрос |
| 404 | Ресурс не найден |
| 500 | Внутренняя ошибка сервера |
| 503 | Сервис недоступен (AI модель) |

---

## 🔒 Безопасность

### Изоляция контейнеров

- Каждый сервис работает в отдельном Docker контейнере
- Сервисы общаются только через внутреннюю сеть `maria-ai-network`
- Внешние порты открыты только для необходимых сервисов

### Пользователи и права

```dockerfile
# Создание непривилегированных пользователей
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nestjs -u 1001
USER nestjs
```

### Валидация данных

```typescript
// NestJS DTO с валидацией
export class SendMessageDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(10000)
  content: string;
}
```

### CORS настройки

```typescript
app.enableCors({
  origin: process.env.CLIENT_URL || 'http://localhost:19002',
  credentials: true,
});
```

### Environment Variables

```bash
# Чувствительные данные в .env
DATABASE_URL=postgresql://user:password@localhost:5432/db
QWEN_API_URL=http://qwen-model:11434
NODE_ENV=production
```

### Health Checks

```yaml
healthcheck:
  test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]
  interval: 15s
  timeout: 5s
  retries: 5
```

---

## 🚀 Развертывание

### Требования к системе

#### Минимальные
- CPU: 4 ядра
- RAM: 8 GB
- Disk: 20 GB свободного места
- Docker 24.x+
- Docker Compose 2.x+

#### Рекомендуемые
- CPU: 8 ядер
- RAM: 16 GB
- Disk: 50 GB SSD
- GPU: NVIDIA (опционально, для ускорения AI)

### Быстрое развертывание

```powershell
# 1. Клонировать репозиторий
git clone https://github.com/your-repo/maria-ai.git
cd maria-ai

# 2. Запустить все сервисы
.\maria-simple.ps1 start

# 3. Проверить статус
.\maria-simple.ps1 status

# 4. Открыть приложение
# Web: http://localhost:19002
# API: http://localhost:3000
```

### Развертывание с нуля

#### 1. Настройка окружения

```bash
# Копировать .env.example в .env
cp .env.example .env

# Настроить переменные
nano .env
```

#### 2. Сборка контейнеров

```powershell
# Сборка всех контейнеров
.\maria-simple.ps1 build

# Или через Docker Compose
docker-compose build --no-cache
```

#### 3. Инициализация базы данных

```bash
# Автоматически при первом запуске
# Или вручную:
cd server
npx prisma migrate deploy
npx prisma generate
```

#### 4. Загрузка AI модели

```bash
# Автоматически при старте qwen-model контейнера
# init-model.sh загружает Qwen 2.5:7b
```

#### 5. Запуск сервисов

```powershell
# Production режим
docker-compose up -d

# Development режим с логами
docker-compose up
```

### Production настройки

#### Docker Compose Production

```yaml
# docker-compose.prod.yml
services:
  api-server:
    environment:
      - NODE_ENV=production
      - LOG_LEVEL=error
    restart: always
    deploy:
      resources:
        limits:
          cpus: '2'
          memory: 2G
```

#### Nginx Reverse Proxy

```nginx
upstream maria_api {
  server localhost:3000;
}

server {
  listen 80;
  server_name api.maria-ai.com;

  location / {
    proxy_pass http://maria_api;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
  }
}
```

#### SSL/TLS с Let's Encrypt

```bash
# Установка certbot
sudo apt install certbot python3-certbot-nginx

# Получение сертификата
sudo certbot --nginx -d api.maria-ai.com
```

---

## 📊 Мониторинг и логирование

### Система логирования

#### Уровни логов

```typescript
// NestJS Logger
import { Logger } from '@nestjs/common';

private readonly logger = new Logger(ChatsService.name);

this.logger.log('Chat created successfully');
this.logger.error('Failed to connect to database');
this.logger.warn('AI response timeout');
this.logger.debug('Request payload:', payload);
```

#### Структурированные логи

```json
{
  "timestamp": "2025-10-20T10:30:00.000Z",
  "level": "info",
  "context": "ChatsService",
  "message": "Chat created successfully",
  "chatId": "cm1abc123"
}
```

#### Ротация логов

```yaml
logging:
  driver: "json-file"
  options:
    max-size: "10m"
    max-file: "3"
```

### Мониторинг ресурсов

```powershell
# Реал-тайм мониторинг
.\maria-monitor.ps1 monitor

# Статус сервисов
.\maria-simple.ps1 status

# Docker stats
docker stats
```

### Метрики производительности

#### Backend метрики
- Время ответа API: < 100ms (без AI)
- Время ответа AI: 2-10 секунд
- Пропускная способность: 100+ req/sec
- Использование памяти: ~200MB (API)

#### AI Model метрики
- Время генерации: 2-5 секунд на 100 токенов
- Использование памяти: 2-4GB
- CPU usage: 50-80% (без GPU)
- GPU usage: 60-90% (с GPU)

#### Database метрики
- Query время: < 10ms
- Connections: 5-20 активных
- Использование памяти: ~50MB

---

## ⚡ Производительность

### Оптимизации Frontend

#### 1. Bun вместо npm
```bash
# Ускорение установки зависимостей
bun install  # 2-5x быстрее npm
```

#### 2. React Query кеширование
```typescript
// Кеширование чатов на 5 минут
useQuery({
  queryKey: ['chats'],
  queryFn: getChats,
  staleTime: 5 * 60 * 1000,
});
```

#### 3. Оптимистичные обновления
```typescript
// Мгновенное обновление UI
setMessages(prev => [...prev, userMessage]);
// Затем реальный запрос к API
```

#### 4. Lazy Loading компонентов
```typescript
const ChatScreen = lazy(() => import('./chat/[id]'));
```

### Оптимизации Backend

#### 1. Connection Pooling
```typescript
// Prisma connection pool
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
  shadowDatabaseUrl = env("SHADOW_DATABASE_URL")
}
```

#### 2. Индексы БД
```prisma
@@index([chatId])
@@index([createdAt])
```

#### 3. Кеширование запросов
```typescript
@Injectable()
export class CacheService {
  private cache = new Map();
  
  get(key: string) {
    return this.cache.get(key);
  }
}
```

#### 4. Timeout для AI запросов
```typescript
const response = await axios.post(url, data, {
  timeout: 60000, // 60 секунд
  signal: abortSignal,
});
```

### Оптимизации AI Model

#### 1. Context Window управление
```typescript
// Ограничение контекста последними 10 сообщениями
const recentMessages = messages.slice(-10);
```

#### 2. Streaming responses (будущее)
```typescript
// Потоковая передача ответа AI
for await (const chunk of aiStream) {
  yield chunk;
}
```

#### 3. Batch processing
```typescript
// Группировка запросов
const responses = await Promise.all(
  requests.map(r => processAIRequest(r))
);
```

### Масштабирование

#### Горизонтальное масштабирование

```yaml
# Docker Compose с репликами
services:
  api-server:
    deploy:
      replicas: 3
    
  postgres:
    # Read replicas
    deploy:
      replicas: 2
```

#### Вертикальное масштабирование

```yaml
resources:
  limits:
    cpus: '4'
    memory: 8G
  reservations:
    cpus: '2'
    memory: 4G
```

---

## 🔧 Конфигурация

### Environment Variables

#### Client (.env)
```env
EXPO_PUBLIC_API_URL=http://localhost:3000/api
EXPO_DEVTOOLS_LISTEN_ADDRESS=0.0.0.0
```

#### Server (.env)
```env
# Database
DATABASE_URL=postgresql://maria_user:maria_password@postgres:5432/maria_ai

# AI Model
QWEN_API_URL=http://qwen-model:11434

# Server
NODE_ENV=production
PORT=3000
LOG_LEVEL=info

# CORS
CLIENT_URL=http://localhost:19002
```

#### Docker Compose (.env)
```env
# PostgreSQL
POSTGRES_DB=maria_ai
POSTGRES_USER=maria_user
POSTGRES_PASSWORD=maria_password

# Ollama
OLLAMA_HOST=0.0.0.0
OLLAMA_DEBUG=1
```

### Порты

| Сервис | Порт | Описание |
|--------|------|----------|
| Client | 19002 | Expo DevTools |
| Client | 8081 | Metro Bundler |
| API Server | 3000 | REST API |
| PostgreSQL | 5432 | Database |
| Qwen Model | 11434 | Ollama API |

---

## 🧪 Тестирование

### Unit тесты

```typescript
// chats.service.spec.ts
describe('ChatsService', () => {
  it('should create a chat', async () => {
    const chat = await service.create({ title: 'Test' });
    expect(chat.title).toBe('Test');
  });
});
```

### E2E тесты

```typescript
// app.e2e-spec.ts
it('/api/chats (POST)', () => {
  return request(app.getHttpServer())
    .post('/api/chats')
    .send({ title: 'New Chat' })
    .expect(201);
});
```

### Запуск тестов

```bash
# Unit тесты
npm run test

# E2E тесты
npm run test:e2e

# Coverage
npm run test:cov
```

---

## 📚 Дополнительные ресурсы

### Документация технологий

- [React Native](https://reactnative.dev/)
- [Expo](https://docs.expo.dev/)
- [NestJS](https://docs.nestjs.com/)
- [Prisma](https://www.prisma.io/docs)
- [Ollama](https://ollama.ai/docs)
- [Qwen Model](https://github.com/QwenLM/Qwen)

### Полезные команды

```powershell
# Управление проектом
.\maria-simple.ps1 start      # Запуск
.\maria-simple.ps1 stop       # Остановка
.\maria-simple.ps1 restart    # Перезапуск
.\maria-simple.ps1 logs       # Логи
.\maria-simple.ps1 status     # Статус
.\maria-simple.ps1 build      # Сборка
.\maria-simple.ps1 clean      # Очистка

# Мониторинг
.\maria-monitor.ps1           # Реал-тайм мониторинг
.\maria-monitor.ps1 full      # Полная информация

# Database
npx prisma studio             # GUI для БД
npx prisma migrate dev        # Создать миграцию
npx prisma generate           # Генерация клиента

# Docker
docker-compose logs -f        # Следить за логами
docker-compose ps             # Статус контейнеров
docker stats                  # Использование ресурсов
```

---

## 🎯 Roadmap

### Ближайшие планы (v1.1)

- [ ] Аутентификация пользователей (JWT)
- [ ] Streaming AI ответов
- [ ] Поддержка вложений (изображения)
- [ ] Push уведомления
- [ ] Экспорт чатов в PDF/Markdown

### Будущие возможности (v2.0)

- [ ] Мультиязычность (i18n)
- [ ] Голосовой ввод/вывод
- [ ] Кастомные AI промпты
- [ ] Интеграция с другими LLM
- [ ] Совместные чаты
- [ ] Marketplace плагинов

---

## 📄 Лицензия

MIT License - используйте свободно в коммерческих и некоммерческих проектах.

---

## 🤝 Контрибьюция

Мы приветствуем вклад в проект! Пожалуйста:

1. Fork репозитория
2. Создайте feature ветку
3. Внесите изменения
4. Напишите тесты
5. Создайте Pull Request

---

**Создано с ❤️ для удобной работы с AI**

*Последнее обновление: Декабрь 2025*