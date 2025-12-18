import requests
import json
import time

class QwenClient:
    def __init__(self, base_url="http://localhost:11434"):
        self.base_url = base_url
        self.model = "qwen2.5:7b"
    
    def generate_response(self, prompt, stream=False, timeout=180):
        """Генерирует ответ от модели Qwen"""
        url = f"{self.base_url}/api/generate"
        payload = {
            "model": self.model,
            "prompt": prompt,
            "stream": stream,
            "options": {
                "temperature": 0.7,
                "num_ctx": 4096,  # Qwen поддерживает больший контекст эффективнее
                "num_predict": 200,  # Увеличиваем длину ответа
                "top_p": 0.8,  # Добавляем top_p для лучшего качества
                "repeat_penalty": 1.1
            }
        }
        
        try:
            print(f"Отправляем запрос к модели...")
            print(f"Запрос: {prompt[:50]}...")
            
            response = requests.post(url, json=payload, timeout=timeout)
            
            print(f"Получен ответ с кодом: {response.status_code}")
            
            if response.status_code != 200:
                return {"error": f"HTTP {response.status_code}: {response.text}"}
            
            response.raise_for_status()
            return response.json()
        except requests.exceptions.Timeout:
            return {"error": f"Таймаут {timeout} секунд превышен"}
        except requests.exceptions.RequestException as e:
            return {"error": str(e)}
    
    def simple_test(self):
        """Простой тест с коротким промптом"""
        print("Тестируем модель с простым промптом...")
        return self.generate_response("2+2=", timeout=60)
    
    def chat(self, messages, timeout=180):
        """Отправляет чат-запрос"""
        url = f"{self.base_url}/api/chat"
        payload = {
            "model": self.model,
            "messages": messages,
            "options": {
                "temperature": 0.7,
                "num_ctx": 4096,
                "top_p": 0.8,
                "repeat_penalty": 1.1
            }
        }
        
        try:
            response = requests.post(url, json=payload, timeout=timeout)
            response.raise_for_status()
            return response.json()
        except requests.exceptions.Timeout:
            return {"error": f"Таймаут {timeout} секунд превышен"}
        except requests.exceptions.RequestException as e:
            return {"error": str(e)}
    
    def check_status(self):
        """Проверяет статус сервера"""
        try:
            url = f"{self.base_url}/api/tags"
            response = requests.get(url, timeout=10)
            response.raise_for_status()
            return response.json()
        except requests.exceptions.RequestException as e:
            return {"error": str(e)}

    def check_model_status(self):
        """Проверяет, загружена ли модель"""
        try:
            url = f"{self.base_url}/api/show"
            payload = {"name": self.model}
            response = requests.post(url, json=payload, timeout=10)
            if response.status_code == 200:
                return {"status": "loaded", "details": response.json()}
            else:
                return {"status": "not_loaded", "error": response.text}
        except requests.exceptions.RequestException as e:
            return {"status": "error", "error": str(e)}

# Пример использования
if __name__ == "__main__":
    client = QwenClient()
    
    # Проверяем статус
    print("Проверяем статус сервера...")
    status = client.check_status()
    if "error" in status:
        print(f"Ошибка соединения: {status['error']}")
        exit(1)
    
    print("✓ Сервер доступен")
    
    # Проверяем статус модели
    print("\nПроверяем статус модели...")
    model_status = client.check_model_status()
    print(f"Статус модели: {model_status.get('status', 'unknown')}")
    
    # Простой тест
    print("\nВыполняем простой тест...")
    start_time = time.time()
    response = client.simple_test()
    end_time = time.time()
    
    print(f"Время выполнения: {end_time - start_time:.2f} секунд")
    
    if "error" in response:
        print(f"Ошибка: {response['error']}")
    else:
        print(f"Ответ модели: {response.get('response', 'Нет ответа')}")
    
    # Более сложный запрос, если простой тест прошел успешно
    if "error" not in response:
        print("\nВыполняем более сложный запрос...")
        complex_response = client.generate_response("Привет! Как дела?", timeout=120)
        
        if "error" in complex_response:
            print(f"Ошибка в сложном запросе: {complex_response['error']}")
        else:
            print(f"Сложный ответ: {complex_response.get('response', 'Нет ответа')}")