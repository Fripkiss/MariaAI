# 🤖 Maria AI

Полнофункциональное AI-приложение с чат-интерфейсом, использующее модель Qwen 2.5:7b.

## 🏗️ Архитектура

```
Maria AI
├── 🧠 AI Model (Qwen 2.5:7b)     # Ollama + Docker
├── 🚀 API Server (NestJS)        # Backend с PostgreSQL
├── 📱 Client (React Native)      # Expo мобильное приложение
└── 🐘 PostgreSQL Database        # Хранение чатов и сообщений
```

## ✨ Возможности

- 💬 **Чат с ИИ** - Интеллектуальные диалоги с моделью Qwen
- 📝 **Markdown поддержка** - Красивое форматирование ответов ИИ
- 💾 **Управление чатами** - Создание, просмотр, удаление чатов
- 📱 **Кроссплатформенность** - iOS, Android, Web через Expo
- 🐳 **Docker контейнеризация** - Простое развертывание

## 🚀 Быстрый старт

### Требования

- Docker & Docker Compose
- 8GB+ RAM (для AI модели)

### Запуск одной командой

**Windows (PowerShell):**

```powershell
.\maria.ps1 start
```

**Linux/macOS:**

```bash
chmod +x maria.sh
./maria.sh start
```

**Или через Docker Compose:**

```bash
docker-compose up -d
```

## 📡 Сервисы

После запуска доступны:

| Сервис        | URL                    | Описание                 |
| ------------- | ---------------------- | ------------------------ |
| 🤖 AI Model   | http://localhost:11434 | Qwen 2.5:7b через Ollama |
| 🚀 API Server | http://localhost:3000  | NestJS REST API          |
| 📱 Client     | http://localhost:19002 | Expo DevTools            |
| 🐘 PostgreSQL | localhost:5432         | База данных              |

## 🛠️ Управление

### PowerShell (Windows)

```powershell
# Запуск всех сервисов
.\maria.ps1 start

# Остановка
.\maria.ps1 stop

# Логи всех сервисов
.\maria.ps1 logs

# Логи конкретного сервиса
.\maria.ps1 logs api-server
.\maria.ps1 logs qwen-model
.\maria.ps1 logs client

# Статус сервисов
.\maria.ps1 status

# Пересборка контейнеров
.\maria.ps1 build

# Очистка данных
.\maria.ps1 clean
```

### Bash (Linux/macOS)

```bash
# Все команды аналогичны, но через ./maria.sh
./maria.sh start
./maria.sh logs qwen-model
```

## 📱 Подключение мобильного устройства

1. **Запустите приложение:**

   ```
   .\maria.ps1 start
   ```

2. **Откройте Expo DevTools:**

   - Перейдите на http://localhost:19002
   - Или сканируйте QR-код в терминале

3. **На мобильном устройстве:**
   - Установите Expo Go из App Store/Google Play
   - Сканируйте QR-код из DevTools

## 🏗️ Структура проекта

```
maria-ai/
├── 📁 ai-model/          # Qwen модель в Docker
│   ├── Dockerfile
│   └── docker-compose.yml
├── 📁 server/            # NestJS API сервер
│   ├── src/
│   ├── prisma/
│   └── Dockerfile
├── 📁 client/            # React Native Expo приложение
│   ├── app/
│   ├── components/
│   └── Dockerfile
├── docker-compose.yml    # Общая конфигурация
├── maria.ps1            # Управление (Windows)
└── maria.sh             # Управление (Linux/macOS)
```

## 🔧 Разработка

### Локальная разработка клиента

```bash
cd client
npm install
npx expo start
```

### Локальная разработка сервера

```bash
cd server
npm install
npm run start:dev
```

### Работа с базой данных

```bash
cd server
npx prisma studio      # GUI для БД
npx prisma migrate dev # Применить миграции
```

## 🐳 Docker конфигурация

### Переменные окружения

Создайте `.env` файлы при необходимости:

**server/.env:**

```env
DATABASE_URL=postgresql://maria_user:maria_password@postgres:5432/maria_ai
QWEN_API_URL=http://qwen-model:11434
NODE_ENV=production
```

**client/.env:**

```env
EXPO_PUBLIC_API_URL=http://localhost:3000/api
```

## 📊 Мониторинг

### Проверка здоровья сервисов

```bash
# Статус всех контейнеров
docker-compose ps

# Логи в реальном времени
docker-compose logs -f

# Использование ресурсов
docker stats
```

### Отладка проблем

```bash
# Логи конкретного сервиса
docker-compose logs qwen-model
docker-compose logs api-server

# Подключение к контейнеру
docker-compose exec api-server sh
docker-compose exec postgres psql -U maria_user -d maria_ai
```

## 🔍 Устранение неполадок

### AI модель не отвечает

```bash
# Проверить статус Ollama
curl http://localhost:11434/api/tags

# Перезапустить модель
docker-compose restart qwen-model
```

### API сервер недоступен

```bash
# Проверить здоровье API
curl http://localhost:3000/api/health

# Проверить подключение к БД
docker-compose exec postgres pg_isready -U maria_user
```

### Expo не подключается

```bash
# Убедитесь что порты свободны
netstat -an | findstr "19002"

# Перезапустить клиент
docker-compose restart client
```

## 📄 Лицензия

MIT License - используйте свободно!

## 🤝 Вклад в проект

1. Fork репозитория
2. Создайте feature ветку
3. Внесите изменения
4. Создайте Pull Request

---

**Создано с ❤️ для удобной работы с AI**
