FROM ollama/ollama:latest

# Создаем рабочую директорию
WORKDIR /app

# Копируем скрипт инициализации
COPY init-model.sh /app/init-model.sh
RUN chmod +x /app/init-model.sh

# Экспонируем порт для API
EXPOSE 11434

# Переопределяем entrypoint и запускаем скрипт
ENTRYPOINT ["/bin/bash"]
CMD ["/app/init-model.sh"]