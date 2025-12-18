#!/bin/bash

# Запускаем Ollama в фоне
ollama serve &

# Ждем, пока Ollama запустится
sleep 10

# Загружаем модель Qwen2.5:7b (более легковесная)
echo "Загружаем модель Qwen2.5:7b..."
ollama pull qwen2.5:7b

# Держим контейнер запущенным
wait