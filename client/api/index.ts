import axios from "axios";

const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000/api";

const api = axios.create({
  baseURL: API_URL,
  timeout: 60000, // Увеличиваем таймаут до 60 секунд для AI запросов
  headers: {
    "Content-Type": "application/json",
  },
});

// Chats
export const getChats = async () => {
  const res = await api.get("/chats");
  return res.data.map((chat: any) => ({
    ...chat,
    createdAt: new Date(chat.createdAt),
    updatedAt: chat.updatedAt ? new Date(chat.updatedAt) : undefined,
  }));
};

export const createChat = async (title: string) => {
  console.log("API: Отправляем запрос на создание чата с заголовком:", title);
  const res = await api.post("/chats", { title });
  console.log("API: Получен ответ:", res.data);

  const result = {
    ...res.data,
    createdAt: new Date(res.data.createdAt),
    updatedAt: res.data.updatedAt ? new Date(res.data.updatedAt) : undefined,
  };

  console.log("API: Обработанный результат:", result);
  return result;
};

export const deleteChat = async (chatId: string) => {
  console.log("API deleteChat: начинаем удаление чата", chatId);
  const response = await api.delete(`/chats/${chatId}`);
  console.log("API deleteChat: чат успешно удален", response.status);
};

// Messages
export const getMessages = async (chatId: string) => {
  const res = await api.get(`/messages/chat/${chatId}`);
  return res.data.map((message: any) => ({
    ...message,
    createdAt: new Date(message.createdAt),
  }));
};

export const sendMessage = async (
  chatId: string,
  content: string,
  signal?: AbortSignal
) => {
  const res = await api.post(
    `/messages/send/${chatId}`,
    { content },
    { signal }
  );
  return {
    userMessage: res.data.userMessage
      ? {
          ...res.data.userMessage,
          createdAt: new Date(res.data.userMessage.createdAt),
        }
      : null,
    aiResponse: res.data.aiResponse
      ? {
          ...res.data.aiResponse,
          createdAt: new Date(res.data.aiResponse.createdAt),
        }
      : null,
  };
};

export default api;
