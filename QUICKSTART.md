# 🚀 Быстрое развертывание Maria AI

## Один Docker для всего!

Весь проект Maria AI теперь собран в единый Docker Compose файл для максимально простого развертывания.

## ⚡ Мгновенный запуск

### Windows (PowerShell):

```powershell
.\maria.ps1 start
```

### Linux/macOS:

```bash
chmod +x maria.sh
./maria.sh start
```

### Или стандартным Docker Compose:

```bash
docker-compose up -d
```

## 📊 Что включено

| Компонент                  | Порт  | Описание             |
| -------------------------- | ----- | -------------------- |
| 🤖 **Qwen AI Model**       | 11434 | Ollama с Qwen 2.5:7b |
| 🚀 **NestJS API**          | 3000  | Backend сервер       |
| 📱 **React Native Client** | 19002 | Expo приложение      |
| 🐘 **PostgreSQL**          | 5432  | База данных          |

## 🎯 После запуска

1. **API доступен:** http://localhost:3000
2. **Expo DevTools:** http://localhost:19002
3. **AI Model API:** http://localhost:11434

## 🛠️ Управление

```powershell
# Статус всех сервисов
.\maria.ps1 status

# Логи в реальном времени
.\maria.ps1 logs

# Логи конкретного сервиса
.\maria.ps1 logs api-server
.\maria.ps1 logs qwen-model

# Остановка
.\maria.ps1 stop

# Полная очистка
.\maria.ps1 clean
```

## 🔧 Автоматические возможности

✅ **Healthchecks** - Автоматическая проверка здоровья сервисов  
✅ **Dependencies** - Правильный порядок запуска контейнеров  
✅ **Volumes** - Persistent storage для AI модели и БД  
✅ **Networking** - Изолированная сеть контейнеров  
✅ **Environment** - Настройки через переменные окружения

## 📱 Подключение мобильного устройства

1. Запустите: `.\maria.ps1 start`
2. Откройте: http://localhost:19002
3. Сканируйте QR-код в Expo Go приложении

## 🚨 Требования

- **Docker** с Docker Compose
- **8GB RAM** (минимум для AI модели)
- **Свободные порты:** 3000, 5432, 11434, 19002

## 🏗️ Архитектура

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Native  │───▶│   NestJS API    │───▶│   Qwen Model    │
│   (Expo Client) │    │   (Backend)     │    │   (Ollama)      │
│   Port: 19002   │    │   Port: 3000    │    │   Port: 11434   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │
                                ▼
                       ┌─────────────────┐
                       │   PostgreSQL    │
                       │   (Database)    │
                       │   Port: 5432    │
                       └─────────────────┘
```

## 🎉 Готово!

Теперь у вас полностью рабочий AI чат-бот с веб и мобильным интерфейсом!
