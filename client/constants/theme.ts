// Цветовая схема приложения Maria AI
export const colors = {
  // Основные цвета темной темы
  background: "#121212", // Основной фон
  surface: "#1E1E1E", // Поверхности (карточки, модальные окна)
  primary: "#FFB6C1", // Светло-розовый акцент
  primaryDark: "#FF91A4", // Темнее розовый для активных состояний

  // Цвета текста
  text: "#E0E0E0", // Основной текст
  textSecondary: "#A0A0A0", // Вторичный текст
  textTertiary: "#666666", // Третичный текст (timestamps)

  // Цвета для сообщений
  userMessage: "#FFB6C1", // Фон сообщений пользователя
  userMessageText: "#1E1E1E", // Текст сообщений пользователя
  aiMessage: "#2A2A2A", // Фон сообщений ИИ
  aiMessageText: "#E0E0E0", // Текст сообщений ИИ

  // Дополнительные цвета
  border: "#333333", // Границы
  shadow: "#000000", // Тени
  input: "#2A2A2A", // Поля ввода
  placeholder: "#666666", // Placeholder текст
};

// Типография
export const typography = {
  // Размеры шрифтов
  title: 20,
  subtitle: 16,
  body: 14,
  caption: 12,
  small: 10,

  // Веса шрифтов
  weights: {
    light: "300" as const,
    regular: "400" as const,
    medium: "500" as const,
    semibold: "600" as const,
    bold: "700" as const,
  },
};

// Отступы и размеры
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Радиусы скругления
export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  round: 50,
};
