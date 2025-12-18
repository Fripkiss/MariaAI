import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, typography, spacing, borderRadius } from "../constants/theme";

interface TypingIndicatorProps {
  message?: string;
  onCancel?: () => void;
}

const TypingIndicator = ({
  message = "AI печатает",
  onCancel,
}: TypingIndicatorProps) => {
  const [dots, setDots] = useState("");
  const [currentMessage, setCurrentMessage] = useState(message);

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => {
        if (prev === "...") return "";
        return prev + ".";
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Меняем сообщение через некоторое время для показа прогресса
    const timeout1 = setTimeout(() => {
      setCurrentMessage("AI обдумывает ответ");
    }, 5000);

    const timeout2 = setTimeout(() => {
      setCurrentMessage("AI генерирует ответ");
    }, 15000);

    const timeout3 = setTimeout(() => {
      setCurrentMessage("Почти готово");
    }, 30000);

    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
      clearTimeout(timeout3);
    };
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.bubble}>
        <Text style={styles.text}>
          {currentMessage}
          {dots}
        </Text>
        {onCancel && (
          <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
            <Ionicons
              name="close-circle"
              size={16}
              color={colors.textSecondary}
            />
            <Text style={styles.cancelText}>Отменить</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    alignItems: "flex-start",
  },

  bubble: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
    maxWidth: "80%",
  },

  text: {
    fontSize: typography.body,
    color: colors.textSecondary,
    fontStyle: "italic",
  },

  cancelButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.xs,
    paddingVertical: spacing.xs,
  },

  cancelText: {
    fontSize: typography.caption,
    color: colors.textSecondary,
    marginLeft: spacing.xs,
  },
});

export default TypingIndicator;
