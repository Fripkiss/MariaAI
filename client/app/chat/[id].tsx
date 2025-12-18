import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import MessageBubble from "../../components/MessageBubble";
import TypingIndicator from "../../components/TypingIndicator";
import { Message } from "../../types/api";
import { getMessages, sendMessage } from "../../api/index";
import {
  colors,
  typography,
  spacing,
  borderRadius,
} from "../../constants/theme";

/**
 * Экран чата с конкретным ИИ
 *
 * Функциональность:
 * - Отображение истории сообщений
 * - Поле ввода нового сообщения (статическое)
 * - Заголовок с названием чата и кнопкой назад
 * - Автоматическая прокрутка к новым сообщениям
 */
export default function ChatScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  // Состояния для чата и сообщений
  const [messages, setMessages] = useState<Message[]>([]);
  const [chatTitle, setChatTitle] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [aiTyping, setAiTyping] = useState(false); // Добавлено состояние для показа "печатает"

  // Состояние для поля ввода (статическое, без реальной отправки)
  const [inputText, setInputText] = useState("");
  const [chatExists, setChatExists] = useState(true);
  const [abortController, setAbortController] =
    useState<AbortController | null>(null);

  // Загрузка сообщений при монтировании
  React.useEffect(() => {
    if (!id) return;
    setLoading(true);
    getMessages(id as string)
      .then((messages) => {
        setMessages(Array.isArray(messages) ? messages : []);
        setChatTitle("Чат"); // Пока что статически, позже можно загружать отдельно
        setChatExists(true);
      })
      .catch((error) => {
        console.error("Ошибка загрузки сообщений:", error);
        setMessages([]);
        setChatTitle("Чат");
        // Проверяем, существует ли чат (404 означает, что чат не найден)
        if (error.response?.status === 404) {
          setChatExists(false);
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  // Если чат не существует, показываем ошибку
  if (!loading && !chatExists) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Чат не найден</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.push("/")}
          >
            <Text style={styles.backButtonText}>Назад</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Обработчик отправки сообщения
  const handleSendMessage = async () => {
    if (!inputText.trim() || sending) return;

    const messageText = inputText.trim();
    setInputText(""); // Очищаем поле сразу
    setSending(true);

    // Создаем AbortController для возможности отмены запроса
    const controller = new AbortController();
    setAbortController(controller);

    // Создаем временное сообщение пользователя
    const tempUserMessage: Message = {
      id: `temp_user_${Date.now()}`,
      content: messageText,
      role: "USER",
      createdAt: new Date(),
      chatId: id as string,
    };

    // Добавляем сообщение пользователя сразу
    setMessages((prev) => [...prev, tempUserMessage]);

    // Показываем индикатор печатания AI
    setAiTyping(true);

    try {
      const response = await sendMessage(
        id as string,
        messageText,
        controller.signal
      );

      // Убираем временное сообщение и добавляем реальные
      setMessages((prev) => {
        const withoutTemp = prev.filter((msg) => msg.id !== tempUserMessage.id);
        const newMessages = [];
        if (response.userMessage) {
          newMessages.push(response.userMessage);
        }
        if (response.aiResponse) {
          newMessages.push(response.aiResponse);
        }
        return [...withoutTemp, ...newMessages];
      });
    } catch (error: any) {
      // В случае ошибки удаляем временное сообщение
      setMessages((prev) =>
        prev.filter((msg) => msg.id !== tempUserMessage.id)
      );

      // Проверяем, была ли операция отменена
      if (error.name === "AbortError" || error.code === "ERR_CANCELED") {
        console.log("Запрос был отменен пользователем");
      } else {
        console.error("Ошибка отправки сообщения:", error);
        // Можно показать уведомление об ошибке
      }
    } finally {
      setSending(false);
      setAiTyping(false);
      setAbortController(null);
    }
  };

  // Обработчик отмены запроса
  const handleCancelRequest = () => {
    if (abortController) {
      abortController.abort();
    }
  };

  // Рендер сообщения для FlatList
  const renderMessage = ({ item, index }: { item: Message; index: number }) => {
    const prevMessage = index > 0 ? messages[index - 1] : null;
    const nextMessage =
      index < messages.length - 1 ? messages[index + 1] : null;
    const isFirst = !prevMessage || prevMessage.role !== item.role;
    const isLast = !nextMessage || nextMessage.role !== item.role;
    return <MessageBubble message={item} isFirst={isFirst} isLast={isLast} />;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Заголовок чата */}
      <View style={styles.header}>
        {/* Кнопка назад */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.push("/")}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={24} color={colors.primary} />
        </TouchableOpacity>

        {/* Информация о чате */}
        <View style={styles.chatInfo}>
          <Text style={styles.chatTitle} numberOfLines={1}>
            {chatTitle}
          </Text>
          <Text style={styles.chatStatus}>Онлайн • ИИ-помощник</Text>
        </View>

        {/* Кнопка опций */}
        <TouchableOpacity style={styles.optionsButton} activeOpacity={0.7}>
          <Ionicons name="ellipsis-vertical" size={20} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Список сообщений */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.chatContainer}
      >
        {loading ? (
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <Text style={{ color: colors.textSecondary }}>
              Загрузка сообщений...
            </Text>
          </View>
        ) : (
          <>
            <FlatList
              data={messages}
              keyExtractor={(item) => item.id}
              renderItem={renderMessage}
              contentContainerStyle={styles.messagesList}
              showsVerticalScrollIndicator={false}
              inverted={false}
              ref={(ref) => {
                if (ref && messages.length > 0) {
                  setTimeout(() => {
                    ref.scrollToEnd({ animated: false });
                  }, 100);
                }
              }}
            />

            {/* Индикатор "AI печатает" */}
            {aiTyping && <TypingIndicator onCancel={handleCancelRequest} />}
          </>
        )}

        {/* Панель ввода сообщения */}
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              value={inputText}
              onChangeText={setInputText}
              onSubmitEditing={handleSendMessage}
              placeholder="Введите сообщение..."
              placeholderTextColor={colors.placeholder}
              multiline
              maxLength={1000}
              returnKeyType="send"
              blurOnSubmit={false}
            />

            {/* Кнопка отправки */}
            <TouchableOpacity
              style={[
                styles.sendButton,
                { opacity: inputText.trim() && !sending ? 1 : 0.5 },
              ]}
              onPress={handleSendMessage}
              disabled={!inputText.trim() || sending}
              activeOpacity={0.7}
            >
              <Ionicons name="send" size={20} color={colors.userMessageText} />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  backButton: {
    padding: spacing.xs,
    marginRight: spacing.sm,
  },

  chatInfo: {
    flex: 1,
  },

  chatTitle: {
    fontSize: typography.subtitle,
    fontWeight: typography.weights.semibold,
    color: colors.text,
    marginBottom: 2,
  },

  chatStatus: {
    fontSize: typography.caption,
    color: colors.textSecondary,
  },

  optionsButton: {
    padding: spacing.xs,
    marginLeft: spacing.sm,
  },

  chatContainer: {
    flex: 1,
  },

  messagesList: {
    flexGrow: 1,
    paddingVertical: spacing.sm,
  },

  inputContainer: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: colors.input,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 44,
  },

  textInput: {
    flex: 1,
    fontSize: typography.body,
    color: colors.text,
    maxHeight: 100,
    marginRight: spacing.sm,
  },

  sendButton: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.round,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.xl,
  },

  errorText: {
    fontSize: typography.subtitle,
    color: colors.text,
    marginBottom: spacing.lg,
    textAlign: "center",
  },

  backButtonText: {
    fontSize: typography.body,
    color: colors.primary,
    fontWeight: typography.weights.medium,
  },
});
