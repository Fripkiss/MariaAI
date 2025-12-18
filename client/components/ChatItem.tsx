import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Chat } from "../types/api";
import { colors, typography, spacing, borderRadius } from "../constants/theme";

interface ChatItemProps {
  chat: Chat;
  onPress: () => void;
  onDelete?: (chatId: string) => void;
}

/**
 * Компонент элемента чата для отображения в списке чатов
 *
 * Отображает:
 * - Аватар чата (иконка робота для ИИ)
 * - Название чата
 * - Превью последнего сообщения
 * - Время последнего сообщения
 * - Счетчик непрочитанных сообщений
 */
export default function ChatItem({ chat, onPress, onDelete }: ChatItemProps) {
  // Форматирование времени для отображения
  const formatTime = (date: Date): string => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return "Только что";
    if (diffMins < 60) return `${diffMins} мин`;
    if (diffHours < 24) return `${diffHours} ч`;
    if (diffDays < 7) return `${diffDays} д`;

    return date.toLocaleDateString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
    });
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7} // Эффект нажатия
    >
      {/* Аватар чата - иконка робота для ИИ */}
      <View style={styles.avatar}>
        <Ionicons name="chatbubble-ellipses" size={28} color={colors.primary} />
      </View>

      {/* Основное содержимое чата */}
      <View style={styles.content}>
        {/* Верхняя строка: название и время */}
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={1}>
            {chat.title}
          </Text>
          <Text style={styles.time}>{formatTime(chat.createdAt)}</Text>
        </View>

        {/* Нижняя строка: превью сообщения и счетчик */}
        <View style={styles.footer}>
          <Text style={styles.lastMessage} numberOfLines={1}>
            {chat.lastMessage}
          </Text>

          {/* Счетчик непрочитанных сообщений */}
          {chat.unreadCount && chat.unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadCount}>
                {chat.unreadCount > 99 ? "99+" : chat.unreadCount}
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Кнопка удаления */}
      {onDelete && (
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => {
            console.log("Нажата кнопка удаления для чата:", chat.id);
            onDelete(chat.id);
          }}
          activeOpacity={0.7}
        >
          <Ionicons
            name="trash-outline"
            size={20}
            color={colors.textSecondary}
          />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    // Основной контейнер элемента чата
    flexDirection: "row",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    alignItems: "center",
  },

  avatar: {
    // Контейнер для аватара
    width: 50,
    height: 50,
    borderRadius: borderRadius.round,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing.md,
    // Тень для аватара
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // Тень для Android
  },

  content: {
    // Основное содержимое (текст)
    flex: 1,
    justifyContent: "space-between",
  },

  header: {
    // Верхняя строка с названием и временем
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.xs,
  },

  title: {
    // Название чата
    flex: 1,
    fontSize: typography.subtitle,
    fontWeight: typography.weights.semibold,
    color: colors.text,
    marginRight: spacing.sm,
  },

  time: {
    // Время последнего сообщения
    fontSize: typography.caption,
    color: colors.textTertiary,
    fontWeight: typography.weights.regular,
  },

  footer: {
    // Нижняя строка с превью и счетчиком
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  lastMessage: {
    // Превью последнего сообщения
    flex: 1,
    fontSize: typography.body,
    color: colors.textSecondary,
    fontWeight: typography.weights.regular,
    marginRight: spacing.sm,
  },

  unreadBadge: {
    // Бейдж с количеством непрочитанных
    backgroundColor: colors.primary,
    borderRadius: borderRadius.round,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.xs,
  },

  unreadCount: {
    // Текст счетчика непрочитанных
    fontSize: typography.small,
    fontWeight: typography.weights.bold,
    color: colors.userMessageText, // Темный текст на светло-розовом фоне
  },

  deleteButton: {
    // Кнопка удаления
    padding: spacing.sm,
    marginLeft: spacing.xs,
  },
});
