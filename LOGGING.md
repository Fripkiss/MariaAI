# 📊 Maria AI - Система логирования и мониторинга сборки

## 🎯 Обзор

Maria AI теперь включает полную систему логирования и мониторинга для каждого этапа сборки и работы контейнеров.

## 🚀 Запуск с детальным логированием

### Основной скрипт (рекомендуется)

```powershell
# Запуск с отображением прогресса сборки
.\maria-simple.ps1 start

# Сборка с детальными логами
.\maria-simple.ps1 build

# Статус и использование ресурсов
.\maria-simple.ps1 status
```

### Продвинутый мониторинг

```powershell
# Реал-тайм мониторинг всех сервисов
.\maria-monitor.ps1

# Полный снимок состояния
.\maria-monitor.ps1 full

# Только логи
.\maria-monitor.ps1 logs
```

## 📋 Что отображается при сборке

### 1. Этапы сборки

- ✅ **Порядок запуска сервисов** - Показывает зависимости
- 🏗️ **Прогресс сборки каждого контейнера** - В реальном времени
- ⏱️ **Временные метки** - Для каждого этапа
- 📊 **Статус здоровья** - Health checks для каждого сервиса

### 2. Детальная информация по сервисам

#### 🐘 PostgreSQL Database

```
postgres [STARTING] - PostgreSQL Database
- Статус: Инициализация базы данных
- Health check: pg_isready каждые 15 секунд
- Логи: SQL запросы и подключения
```

#### 🤖 Qwen AI Model

```
qwen-model [BUILDING] - Qwen 2.5:7b AI Model
- Статус: Загрузка Ollama и модели Qwen
- Health check: API доступность каждые 20 секунд
- Логи: Загрузка модели и AI запросы
```

#### 🚀 NestJS API Server

```
api-server [BUILDING] - NestJS Backend API
- Статус: Установка Node.js зависимостей
- Health check: HTTP endpoint каждые 15 секунд
- Логи: Запуск сервера и API запросы
```

#### 📱 React Native Client

```
client [BUILDING] - React Native Expo Client
- Статус: Установка React Native зависимостей
- Логи: Expo Metro bundler и DevTools
```

## 🔧 Команды логирования

### Просмотр логов

```powershell
# Все сервисы с временными метками
.\maria-simple.ps1 logs

# Конкретный сервис
.\maria-simple.ps1 logs api-server
.\maria-simple.ps1 logs qwen-model
.\maria-simple.ps1 logs postgres
.\maria-simple.ps1 logs client

# Логи с фильтрацией по цветам
# - Красный: ERROR, FATAL
# - Желтый: WARN, WARNING
# - Синий: INFO
# - Белый: Обычные сообщения
```

### Мониторинг ресурсов

```powershell
# Использование CPU и памяти
.\maria-simple.ps1 status

# Реал-тайм мониторинг
.\maria-monitor.ps1 monitor

# Подробная информация о сети и volumes
.\maria-monitor.ps1 full
```

## 📊 Примеры вывода

### Запуск сервисов

```
[16:21:15] Starting Maria AI Platform...
============================================================

Services will be started in order:
postgres [STARTING] - PostgreSQL Database
qwen-model [STARTING] - Qwen 2.5:7b AI Model
api-server [STARTING] - NestJS Backend API
client [STARTING] - React Native Expo Client

[16:21:16] Building and starting all services...
============================================================
Building postgres - Using pre-built image
Building qwen-model - Installing Ollama and downloading Qwen model
Building api-server - Installing Node.js dependencies and building NestJS
Building client - Installing React Native dependencies

[16:23:45] Maria AI Platform Started Successfully!
============================================================
```

### Статус сервисов

```
[16:21:15] Maria AI Platform Status
============================================================

Container Status:
NAME              IMAGE                    STATUS              PORTS
maria-postgres    postgres:15-alpine       Up 5 minutes        5432->5432
maria-qwen        mariaai_qwen-model       Up 3 minutes        11434->11434
maria-api         mariaai_api-server       Up 2 minutes        3000->3000
maria-client      mariaai_client           Up 1 minute         19002->19002

Resource Usage:
NAME              CPU %     MEM USAGE / LIMIT     NET I/O
maria-postgres    0.02%     45.34MiB / 15.35GiB   2.1kB / 1.8kB
maria-qwen        2.15%     2.1GiB / 15.35GiB     156kB / 98kB
maria-api         0.15%     128.5MiB / 15.35GiB   5.2kB / 3.1kB
maria-client      1.05%     89.2MiB / 15.35GiB    15kB / 12kB
```

## 🐳 Конфигурация Docker

### Улучшенные настройки логирования

- **Ротация логов**: Максимум 3 файла по 10-50MB
- **Временные метки**: Во всех логах
- **Метки сервисов**: Для фильтрации
- **Health checks**: С сокращенными интервалами

### Мониторинг в реальном времени

- **CPU и память**: Каждые 5 секунд
- **Состояние сервисов**: Автообновление
- **Последние логи**: С цветовой индикацией
- **Сетевая информация**: Volumes и networks

## 🎯 Troubleshooting с логами

### Проблемы сборки

```powershell
# Если сборка зависает
.\maria-simple.ps1 logs qwen-model

# Если API не отвечает
.\maria-simple.ps1 logs api-server

# Общие проблемы
.\maria-monitor.ps1 full
```

### Анализ производительности

```powershell
# Использование ресурсов
.\maria-simple.ps1 status

# Длительный мониторинг
.\maria-monitor.ps1 monitor 10  # Обновление каждые 10 секунд
```

## ✅ Готово!

Теперь у вас есть полная система мониторинга Maria AI с:

- 📊 Детальным отображением этапов сборки
- 🔍 Реал-тайм мониторингом всех сервисов
- 📋 Цветными логами с фильтрацией
- 💾 Мониторингом ресурсов
- 🏥 Health checks для всех компонентов
