import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import ChatItem from "../components/ChatItem";
import { Chat } from "../types/api";
import { getChats, createChat, deleteChat } from "../api/index";
import { colors, typography, spacing, borderRadius } from "../constants/theme";

/**
 * Главный экран приложения - список чатов
 *
 * Функциональность:
 * - Отображает список всех чатов с ИИ
 * - Показывает превью последнего сообщения
 * - Индикатор непрочитанных сообщений
 * - Кнопка создания нового чата
 * - Заголовок приложения "Maria AI"
 */
export default function HomeScreen() {
  const router = useRouter();
  const [chats, setChats] = React.useState<Chat[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [creating, setCreating] = React.useState(false);

  // Загрузка чатов при монтировании
  React.useEffect(() => {
    setLoading(true);
    getChats()
      .then((data) => setChats(data))
      .catch(() => setChats([]))
      .finally(() => setLoading(false));
  }, []);

  // Обработчик перехода к конкретному чату
  const handleChatPress = (chatId: string) => {
    router.push(`/chat/${chatId}` as any);
  };

  // Обработчик создания нового чата
  const handleNewChat = async () => {
    console.log("Начинаем создание нового чата...");
    setCreating(true);
    try {
      const newChat = await createChat("Новый чат");
      console.log("Чат создан:", newChat);
      setChats((prev) => [newChat, ...prev]);
      console.log("Переходим к чату:", newChat.id);

      // Небольшая задержка для обновления состояния
      setTimeout(() => {
        router.push(`/chat/${newChat.id}` as any);
      }, 100);
    } catch (error) {
      console.error("Ошибка создания чата:", error);
      // Можно показать ошибку пользователю
      alert("Ошибка создания чата. Попробуйте еще раз.");
    } finally {
      setCreating(false);
    }
  };

  // Обработчик удаления чата для тестирования (без диалога)
  const handleDeleteChatDirect = async (chatId: string) => {
    console.log("Прямое удаление чата:", chatId);
    try {
      console.log("Вызываем API deleteChat...");
      await deleteChat(chatId);
      console.log("API deleteChat успешно выполнен");
      console.log("Обновляем локальное состояние...");
      setChats((prev) => {
        const updated = prev.filter((chat) => chat.id !== chatId);
        console.log("Новый список чатов:", updated);
        return updated;
      });
      console.log("Чат успешно удален из UI");
    } catch (error) {
      console.error("Ошибка удаления чата:", error);
      Alert.alert("Ошибка", "Не удалось удалить чат. Попробуйте еще раз.");
    }
  };

  // Обработчик удаления чата
  const handleDeleteChat = (chatId: string) => {
    console.log("handleDeleteChat вызван для ID:", chatId);
    const chat = chats.find((c) => c.id === chatId);
    const chatTitle = chat?.title || "чат";
    console.log("Найден чат для удаления:", chat);

    console.log("Показываем диалог подтверждения...");
    Alert.alert(
      "Удалить чат",
      `Вы уверены, что хотите удалить "${chatTitle}"? Это действие нельзя отменить.`,
      [
        {
          text: "Отмена",
          style: "cancel",
          onPress: () => console.log("Удаление отменено пользователем"),
        },
        {
          text: "Удалить",
          style: "destructive",
          onPress: () => {
            console.log("Пользователь подтвердил удаление чата:", chatId);
            handleDeleteChatDirect(chatId);
          },
        },
      ]
    );
  };

  // Рендер элемента чата для FlatList
  const renderChatItem = ({ item }: { item: Chat }) => (
    <ChatItem
      chat={item}
      onPress={() => handleChatPress(item.id)}
      onDelete={handleDeleteChatDirect} // Временно используем прямое удаление для тестирования
    />
  );

  // Разделитель между элементами списка
  const ItemSeparator = () => <View style={styles.separator} />;

  return (
    <SafeAreaView style={styles.container}>
      {/* Настройка строки состояния для темной темы */}
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Заголовок приложения */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Maria AI</Text>
          {/* Декоративная иконка рядом с названием */}
          <Ionicons
            name="sparkles"
            size={24}
            color={colors.primary}
            style={styles.titleIcon}
          />
        </View>

        {/* Подзаголовок */}
        <Text style={styles.subtitle}>Ваш персональный ИИ-помощник</Text>
      </View>

      {/* Список чатов */}
      {loading ? (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text style={{ color: colors.textSecondary }}>Загрузка чатов...</Text>
        </View>
      ) : (
        <FlatList
          data={chats}
          keyExtractor={(item) => item.id}
          renderItem={renderChatItem}
          ItemSeparatorComponent={ItemSeparator}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={true}
          maxToRenderPerBatch={10}
          windowSize={10}
        />
      )}

      {/* Плавающая кнопка создания нового чата */}
      <TouchableOpacity
        style={[styles.fab, { opacity: creating ? 0.6 : 1 }]}
        onPress={handleNewChat}
        activeOpacity={0.8}
        disabled={creating}
      >
        <Ionicons
          name={creating ? "hourglass" : "add"}
          size={28}
          color={colors.userMessageText}
        />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    // Основной контейнер экрана
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    // Заголовочная секция
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  titleContainer: {
    // Контейнер для названия приложения
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xs,
  },

  title: {
    // Главное название "Maria AI"
    fontSize: typography.title + 4, // Увеличенный размер для заголовка
    fontWeight: typography.weights.bold,
    color: colors.text,
    textAlign: "center",
  },

  titleIcon: {
    // Иконка рядом с названием
    marginLeft: spacing.sm,
  },

  subtitle: {
    // Подзаголовок
    fontSize: typography.body,
    fontWeight: typography.weights.regular,
    color: colors.textSecondary,
    textAlign: "center",
  },

  listContainer: {
    // Контейнер для списка чатов
    flexGrow: 1,
  },

  separator: {
    // Разделитель между элементами списка
    height: 1,
    backgroundColor: colors.border,
    marginLeft: spacing.md + 50 + spacing.md, // Отступ на ширину аватара
  },

  fab: {
    // Плавающая кнопка действия (FAB)
    position: "absolute",
    bottom: spacing.xl,
    right: spacing.md,
    width: 56,
    height: 56,
    borderRadius: borderRadius.round,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    // Тень для FAB
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8, // Тень для Android
  },
});
