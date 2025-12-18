#!/bin/bash

# Скрипт для переключения модели Qwen

MODELS=("qwen2.5:1.5b" "qwen2.5:3b" "qwen2.5:7b" "qwen2.5:14b" "qwen2.5:32b")
DESCRIPTIONS=(
    "1.5B - Самая быстрая (~1GB)"
    "3B - Легкая (~2GB)" 
    "7B - Рекомендуемая (~4GB)"
    "14B - Качественная (~8GB)"
    "32B - Максимальная (~18GB)"
)

echo "Выберите модель Qwen:"
echo "=================="

for i in "${!MODELS[@]}"; do
    echo "$((i+1)). ${DESCRIPTIONS[$i]}"
done

echo
read -p "Введите номер модели (1-${#MODELS[@]}): " choice

if [[ $choice -ge 1 && $choice -le ${#MODELS[@]} ]]; then
    selected_model="${MODELS[$((choice-1))]}"
    echo
    echo "Выбрана модель: $selected_model"
    echo
    
    # Обновляем init-model.sh
    sed -i "s/qwen2\.5:[0-9\.]*[a-z]*/${selected_model}/g" init-model.sh
    
    # Обновляем client.py
    sed -i "s/qwen2\.5:[0-9\.]*[a-z]*/${selected_model}/g" client.py
    
    echo "✅ Файлы обновлены для модели $selected_model"
    echo
    echo "Для применения изменений выполните:"
    echo "docker-compose down"
    echo "docker-compose up --build -d"
    
else
    echo "❌ Неверный выбор"
    exit 1
fi