import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Markdown from "react-native-markdown-display";
import { Message } from "../types/api";
import { colors, typography, spacing, borderRadius } from "../constants/theme";

interface MessageBubbleProps {
  message: Message;
  isFirst?: boolean; // Первое сообщение в группе от одного отправителя
  isLast?: boolean; // Последнее сообщение в группе от одного отправителя
}

/**
 * Компонент пузырька сообщения
 *
 * Особенности дизайна:
 * - Сообщения пользователя: справа, светло-розовый фон
 * - Сообщения ИИ: слева, темно-серый фон
 * - Адаптивная ширина до 80% экрана
 * - Временная метка под каждым сообщением
 * - Скругленные углы с учетом группировки сообщений
 */
export default function MessageBubble({
  message,
  isFirst = true,
  isLast = true,
}: MessageBubbleProps) {
  const isUser = message.role === "USER";

  // Форматирование времени сообщения
  const formatMessageTime = (date: Date): string => {
    return date.toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Динамические стили в зависимости от отправителя и позиции в группе
  const getBubbleStyle = () => {
    return [
      styles.bubble,
      isUser ? styles.userBubble : styles.aiBubble,
      // Адаптивное скругление углов для группировки сообщений
      {
        borderTopRightRadius:
          isUser && isFirst ? borderRadius.lg : borderRadius.sm,
        borderBottomRightRadius:
          isUser && isLast ? borderRadius.lg : borderRadius.sm,
        borderTopLeftRadius:
          !isUser && isFirst ? borderRadius.lg : borderRadius.sm,
        borderBottomLeftRadius:
          !isUser && isLast ? borderRadius.lg : borderRadius.sm,
      },
    ];
  };

  const getContainerStyle = () => {
    return [
      styles.container,
      isUser ? styles.userContainer : styles.aiContainer,
    ];
  };

  // Стили для Markdown компонента
  const getMarkdownStyles = () => {
    return {
      body: {
        fontSize: typography.body,
        fontWeight: typography.weights.regular,
        color: colors.aiMessageText,
        lineHeight: typography.body * 1.4,
        margin: 0,
        padding: 0,
      },
      heading1: {
        fontSize: typography.title,
        fontWeight: typography.weights.bold,
        color: colors.aiMessageText,
        marginBottom: spacing.xs,
        marginTop: spacing.xs,
      },
      heading2: {
        fontSize: typography.subtitle,
        fontWeight: typography.weights.bold,
        color: colors.aiMessageText,
        marginBottom: spacing.xs,
        marginTop: spacing.xs,
      },
      heading3: {
        fontSize: typography.body + 2,
        fontWeight: typography.weights.semibold,
        color: colors.aiMessageText,
        marginBottom: spacing.xs,
        marginTop: spacing.xs,
      },
      paragraph: {
        fontSize: typography.body,
        color: colors.aiMessageText,
        marginBottom: spacing.xs,
        lineHeight: typography.body * 1.4,
      },
      strong: {
        fontWeight: typography.weights.bold,
        color: colors.aiMessageText,
      },
      em: {
        fontStyle: "italic" as "italic",
        color: colors.aiMessageText,
      },
      code_inline: {
        backgroundColor: colors.background,
        color: colors.primary,
        fontSize: typography.body - 1,
        paddingHorizontal: spacing.xs,
        paddingVertical: 2,
        borderRadius: borderRadius.sm,
      },
      code_block: {
        backgroundColor: colors.background,
        color: colors.text,
        fontSize: typography.body - 1,
        padding: spacing.sm,
        borderRadius: borderRadius.md,
        marginVertical: spacing.xs,
      },
      fence: {
        backgroundColor: colors.background,
        color: colors.text,
        fontSize: typography.body - 1,
        padding: spacing.sm,
        borderRadius: borderRadius.md,
        marginVertical: spacing.xs,
      },
      list_item: {
        fontSize: typography.body,
        color: colors.aiMessageText,
        marginBottom: spacing.xs / 2,
      },
      bullet_list: {
        marginBottom: spacing.xs,
      },
      ordered_list: {
        marginBottom: spacing.xs,
      },
      blockquote: {
        backgroundColor: colors.surface,
        borderLeftWidth: 3,
        borderLeftColor: colors.primary,
        paddingLeft: spacing.sm,
        paddingVertical: spacing.xs,
        marginVertical: spacing.xs,
        fontStyle: "italic" as "italic",
      },
    };
  };

  return (
    <View style={styles.messageWrapper}>
      {/* Основной контейнер сообщения */}
      <View style={getContainerStyle()}>
        {/* Пузырек с текстом сообщения */}
        <View style={getBubbleStyle()}>
          {isUser ? (
            <Text style={styles.userText}>{message.content}</Text>
          ) : (
            <Markdown style={getMarkdownStyles()}>{message.content}</Markdown>
          )}
        </View>
      </View>

      {/* Временная метка */}
      <View
        style={[
          styles.timestampContainer,
          isUser ? styles.userTimestamp : styles.aiTimestamp,
        ]}
      >
        <Text style={styles.timestamp}>
          {formatMessageTime(message.createdAt)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  messageWrapper: {
    // Обертка для всего сообщения (пузырек + время)
    marginVertical: spacing.xs,
  },

  container: {
    // Контейнер для выравнивания сообщения
    flexDirection: "row",
    marginHorizontal: spacing.md,
  },

  userContainer: {
    // Выравнивание сообщений пользователя по правому краю
    justifyContent: "flex-end",
  },

  aiContainer: {
    // Выравнивание сообщений ИИ по левому краю
    justifyContent: "flex-start",
  },

  bubble: {
    // Базовые стили для пузырька сообщения
    maxWidth: "80%", // Максимальная ширина 80% экрана
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
    // Тень для глубины
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2, // Тень для Android
  },

  userBubble: {
    // Стили для сообщений пользователя
    backgroundColor: colors.userMessage, // Светло-розовый фон
    borderTopLeftRadius: borderRadius.lg,
    borderBottomLeftRadius: borderRadius.lg,
  },

  aiBubble: {
    // Стили для сообщений ИИ
    backgroundColor: colors.aiMessage, // Темно-серый фон
    borderTopRightRadius: borderRadius.lg,
    borderBottomRightRadius: borderRadius.lg,
  },

  userText: {
    // Текст сообщений пользователя
    fontSize: typography.body,
    fontWeight: typography.weights.regular,
    color: colors.userMessageText, // Темный текст на светлом фоне
    lineHeight: typography.body * 1.4, // Межстрочный интервал
  },

  aiText: {
    // Текст сообщений ИИ
    fontSize: typography.body,
    fontWeight: typography.weights.regular,
    color: colors.aiMessageText, // Светлый текст на темном фоне
    lineHeight: typography.body * 1.4, // Межстрочный интервал
  },

  timestampContainer: {
    // Контейнер для временной метки
    flexDirection: "row",
    marginHorizontal: spacing.md,
    marginTop: spacing.xs,
  },

  userTimestamp: {
    // Выравнивание времени для сообщений пользователя
    justifyContent: "flex-end",
  },

  aiTimestamp: {
    // Выравнивание времени для сообщений ИИ
    justifyContent: "flex-start",
  },

  timestamp: {
    // Стили для текста времени
    fontSize: typography.small,
    color: colors.textTertiary,
    fontWeight: typography.weights.regular,
  },
});
