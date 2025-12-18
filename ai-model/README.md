# Qwen2.5 AI Model Server

Этот проект разворачивает модель Qwen2.5 локально в Docker контейнере с использованием Ollama.

## Системные требования

- Docker и Docker Compose
- NVIDIA GPU с поддержкой CUDA (рекомендуется, но не обязательно)
- Минимум 8GB RAM (для модели Qwen2.5:7b)
- Свободное место на диске: ~5GB

## Установка и запуск

1. Убедитесь, что Docker запущен
2. Для GPU поддержки установите NVIDIA Container Toolkit

### Запуск с GPU (рекомендуется):

```bash
docker-compose up -d
```

### Запуск без GPU (CPU-only):

```bash
docker-compose -f docker-compose.cpu.yml up -d
```

## Использование

После запуска модель будет доступна по адресу: `http://localhost:11434`

### Пример запроса:

```bash
curl -X POST http://localhost:11434/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "model": "qwen2.5:7b",
    "prompt": "Привет! Как дела?",
    "stream": false
  }'
```

### Проверка статуса:

```bash
curl http://localhost:11434/api/tags
```

## Выбор модели

По умолчанию используется `qwen2.5:7b` (4GB). Для других потребностей доступны:

- `qwen2.5:1.5b` - Самая быстрая (~1GB RAM)
- `qwen2.5:3b` - Легкая (~2-4GB RAM)
- `qwen2.5:7b` - Рекомендуемая (~6-8GB RAM)
- `qwen2.5:14b` - Качественная (~12-16GB RAM)

Для переключения модели:

1. Отредактируйте `init-model.sh` - замените `qwen2.5:7b` на нужную
2. Обновите `client.py` - измените `self.model` на выбранную модель
3. Пересоберите: `docker-compose up --build -d`

## Остановка

```bash
docker-compose down
```

## Преимущества Qwen

- 🚀 В 3-4 раза быстрее Gemma
- 💾 Использует меньше памяти
- 🌍 Лучше поддерживает русский язык
- 📊 Более эффективный для длинных текстов

## Логи

```bash
docker-compose logs -f gemma-model
```
