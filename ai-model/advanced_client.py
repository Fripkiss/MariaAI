import requests
import json
import time
from typing import List, Dict, Optional

class AdvancedQwenClient:
    """Расширенный клиент для работы с моделью Qwen через Ollama API"""
    
    def __init__(self, base_url="http://localhost:11434", model="qwen2.5:7b"):
        self.base_url = base_url
        self.model = model
        self.conversation_history = []
    
    def generate_response(self, prompt: str, stream=False, timeout=120, **options) -> Dict:
        """Генерирует ответ от модели Qwen с настраиваемыми параметрами"""
        url = f"{self.base_url}/api/generate"
        
        # Оптимизированные настройки для Qwen
        default_options = {
            "temperature": 0.7,
            "num_ctx": 4096,
            "num_predict": 200,
            "top_p": 0.8,
            "top_k": 40,
            "repeat_penalty": 1.1,
            "repeat_last_n": 64
        }
        
        # Объединяем с пользовательскими настройками
        default_options.update(options)
        
        payload = {
            "model": self.model,
            "prompt": prompt,
            "stream": stream,
            "options": default_options
        }
        
        try:
            print(f"🤖 Запрос к Qwen: {prompt[:50]}...")
            start_time = time.time()
            
            response = requests.post(url, json=payload, timeout=timeout)
            response.raise_for_status()
            
            result = response.json()
            end_time = time.time()
            
            print(f"⏱️ Время ответа: {end_time - start_time:.2f}s")
            return result
            
        except requests.exceptions.Timeout:
            return {"error": f"Таймаут {timeout} секунд превышен"}
        except requests.exceptions.RequestException as e:
            return {"error": str(e)}
    
    def chat_with_history(self, message: str, system_prompt: Optional[str] = None, max_history: int = 10) -> Dict:
        """Чат с сохранением истории разговора"""
        
        # Добавляем системный промпт если указан
        if system_prompt and not self.conversation_history:
            self.conversation_history.append({
                "role": "system",
                "content": system_prompt
            })
        
        # Добавляем сообщение пользователя
        self.conversation_history.append({
            "role": "user", 
            "content": message
        })
        
        # Ограничиваем историю
        if len(self.conversation_history) > max_history * 2:
            # Оставляем системный промпт (если есть) + последние сообщения
            system_msgs = [msg for msg in self.conversation_history if msg["role"] == "system"]
            recent_msgs = self.conversation_history[-(max_history * 2):]
            self.conversation_history = system_msgs + recent_msgs
        
        url = f"{self.base_url}/api/chat"
        payload = {
            "model": self.model,
            "messages": self.conversation_history,
            "options": {
                "temperature": 0.7,
                "num_ctx": 4096,
                "top_p": 0.8,
                "repeat_penalty": 1.1
            }
        }
        
        try:
            response = requests.post(url, json=payload, timeout=120)
            response.raise_for_status()
            result = response.json()
            
            # Добавляем ответ в историю
            if "message" in result and "content" in result["message"]:
                self.conversation_history.append({
                    "role": "assistant",
                    "content": result["message"]["content"]
                })
            
            return result
            
        except requests.exceptions.RequestException as e:
            return {"error": str(e)}
    
    def clear_history(self):
        """Очищает историю разговора"""
        self.conversation_history = []
        print("🗑️ История разговора очищена")
    
    def get_available_models(self) -> List[str]:
        """Получает список доступных моделей"""
        try:
            url = f"{self.base_url}/api/tags"
            response = requests.get(url, timeout=10)
            response.raise_for_status()
            data = response.json()
            return [model["name"] for model in data.get("models", [])]
        except requests.exceptions.RequestException as e:
            return []
    
    def switch_model(self, new_model: str) -> bool:
        """Переключается на другую модель"""
        available_models = self.get_available_models()
        if new_model in available_models:
            self.model = new_model
            print(f"🔄 Переключено на модель: {new_model}")
            return True
        else:
            print(f"❌ Модель {new_model} недоступна")
            print(f"📋 Доступные модели: {', '.join(available_models)}")
            return False
    
    def benchmark_model(self, test_prompts: Optional[List[str]] = None) -> Dict:
        """Тестирует производительность модели"""
        if not test_prompts:
            test_prompts = [
                "2+2=",
                "Привет! Как дела?",
                "Объясни квантовую физику простыми словами",
                "Напиши короткий рассказ о роботе"
            ]
        
        results = {"model": self.model, "tests": []}
        
        for i, prompt in enumerate(test_prompts):
            print(f"🧪 Тест {i+1}/{len(test_prompts)}: {prompt[:30]}...")
            
            start_time = time.time()
            response = self.generate_response(prompt, timeout=60)
            end_time = time.time()
            
            test_result = {
                "prompt": prompt,
                "time": end_time - start_time,
                "success": "error" not in response,
                "response_length": len(response.get("response", "")) if "error" not in response else 0
            }
            
            results["tests"].append(test_result)
            time.sleep(1)  # Небольшая пауза между тестами
        
        # Подсчитываем статистику
        successful_tests = [t for t in results["tests"] if t["success"]]
        if successful_tests:
            avg_time = sum(t["time"] for t in successful_tests) / len(successful_tests)
            avg_length = sum(t["response_length"] for t in successful_tests) / len(successful_tests)
            
            results["summary"] = {
                "success_rate": len(successful_tests) / len(test_prompts),
                "avg_response_time": avg_time,
                "avg_response_length": avg_length
            }
        
        return results

# Интерактивный режим чата
def interactive_chat():
    """Запускает интерактивный чат с моделью"""
    client = AdvancedQwenClient()
    
    print("🤖 Qwen Chat - Интерактивный режим")
    print("Команды: /help, /clear, /models, /switch <model>, /benchmark, /quit")
    print("=" * 50)
    
    # Проверяем соединение
    if not client.get_available_models():
        print("❌ Не удается подключиться к серверу Ollama")
        return
    
    while True:
        try:
            user_input = input("\n👤 Вы: ").strip()
            
            if user_input.lower() in ['/quit', '/exit', 'выход']:
                print("👋 До свидания!")
                break
            elif user_input == '/help':
                print("📖 Доступные команды:")
                print("/clear - очистить историю")
                print("/models - показать доступные модели")
                print("/switch <model> - переключить модель")
                print("/benchmark - тест производительности")
                print("/quit - выход")
                continue
            elif user_input == '/clear':
                client.clear_history()
                continue
            elif user_input == '/models':
                models = client.get_available_models()
                print(f"📋 Доступные модели: {', '.join(models)}")
                print(f"🎯 Текущая модель: {client.model}")
                continue
            elif user_input.startswith('/switch '):
                new_model = user_input[8:].strip()
                client.switch_model(new_model)
                continue
            elif user_input == '/benchmark':
                print("🧪 Запускаем тест производительности...")
                results = client.benchmark_model()
                if "summary" in results:
                    summary = results["summary"]
                    print(f"📊 Результаты теста:")
                    print(f"   Успешность: {summary['success_rate']:.1%}")
                    print(f"   Среднее время: {summary['avg_response_time']:.2f}s")
                    print(f"   Средняя длина ответа: {summary['avg_response_length']:.0f} символов")
                continue
            elif not user_input:
                continue
            
            # Отправляем сообщение
            response = client.chat_with_history(user_input)
            
            if "error" in response:
                print(f"❌ Ошибка: {response['error']}")
            elif "message" in response:
                print(f"🤖 Qwen: {response['message']['content']}")
            else:
                print("❓ Неожиданный формат ответа")
                
        except KeyboardInterrupt:
            print("\n👋 До свидания!")
            break
        except Exception as e:
            print(f"❌ Ошибка: {e}")

if __name__ == "__main__":
    interactive_chat()