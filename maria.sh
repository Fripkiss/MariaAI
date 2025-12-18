#!/bin/bash

# Maria AI - Управление Docker контейнерами
# Использование: ./maria.sh [start|stop|restart|logs|build|clean]

PROJECT_NAME="maria-ai"

case "$1" in
  start)
    echo "🚀 Запускаем Maria AI..."
    docker-compose up -d
    echo "✅ Maria AI запущена!"
    echo ""
    echo "📱 Сервисы:"
    echo "   • AI Model (Qwen): http://localhost:11434"
    echo "   • API Server: http://localhost:3000"
    echo "   • Client (Expo): http://localhost:19002"
    echo "   • PostgreSQL: localhost:5432"
    echo ""
    echo "📋 Логи: ./maria.sh logs"
    ;;
  
  stop)
    echo "🛑 Останавливаем Maria AI..."
    docker-compose down
    echo "✅ Maria AI остановлена!"
    ;;
    
  restart)
    echo "🔄 Перезапускаем Maria AI..."
    docker-compose restart
    echo "✅ Maria AI перезапущена!"
    ;;
    
  logs)
    if [ -z "$2" ]; then
      echo "📋 Логи всех сервисов:"
      docker-compose logs -f
    else
      echo "📋 Логи сервиса $2:"
      docker-compose logs -f "$2"
    fi
    ;;
    
  build)
    echo "🏗️  Пересобираем контейнеры..."
    docker-compose build --no-cache
    echo "✅ Контейнеры пересобраны!"
    ;;
    
  clean)
    echo "🧹 Очищаем систему..."
    docker-compose down -v
    docker system prune -f
    docker volume prune -f
    echo "✅ Система очищена!"
    ;;
    
  status)
    echo "📊 Статус сервисов:"
    docker-compose ps
    ;;
    
  *)
    echo "Maria AI - Управление контейнерами"
    echo ""
    echo "Использование: $0 {start|stop|restart|logs|build|clean|status}"
    echo ""
    echo "Команды:"
    echo "  start   - Запустить все сервисы"
    echo "  stop    - Остановить все сервисы" 
    echo "  restart - Перезапустить все сервисы"
    echo "  logs    - Показать логи (logs [service_name])"
    echo "  build   - Пересобрать контейнеры"
    echo "  clean   - Очистить данные и volumes"
    echo "  status  - Показать статус сервисов"
    echo ""
    echo "Примеры:"
    echo "  $0 start"
    echo "  $0 logs api-server"
    echo "  $0 logs qwen-model"
    exit 1
    ;;
esac