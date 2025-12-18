# Тестирование MariaAI Backend API

## 1. Проверка здоровья
curl -X GET http://localhost:3000/api/health

## 2. Создание чата
$chatResponse = curl -X POST http://localhost:3000/api/chats `
  -H "Content-Type: application/json" `
  -d '{"title": "Мой первый чат"}'

Write-Host "Ответ создания чата: $chatResponse"

## 3. Получение всех чатов  
curl -X GET http://localhost:3000/api/chats

## 4. Отправка сообщения (нужно будет заменить CHAT_ID на реальный ID из п.2)
# curl -X POST http://localhost:3000/api/messages/send/CHAT_ID `
#   -H "Content-Type: application/json" `
#   -d '{"content": "Привет! Расскажи анекдот"}'