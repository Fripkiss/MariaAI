// Типы данных для приложения Maria AI

export interface Message {
  id: string;
  content: string; // изменено с text на content
  role: "USER" | "ASSISTANT"; // изменено с sender на role, соответствует бэкенду
  createdAt: Date; // изменено с timestamp на createdAt
  chatId: string; // добавлено для соответствия бэкенду
  aiModel?: string;
  tokens?: number;
  duration?: number;
  isRead?: boolean;
}

export interface Chat {
  id: string;
  title: string;
  lastMessage?: string; // сделано опциональным
  createdAt: Date; // изменено с timestamp на createdAt
  unreadCount?: number;
}

// Моковые данные для демонстрации
export const mockChats: Chat[] = [
  {
    id: "1",
    title: "Беседа с Maria AI",
    lastMessage: "Конечно! Я помогу вам с изучением React Native.",
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 минут назад
    unreadCount: 2,
    messages: [
      {
        id: "m1",
        text: "Привет! Как дела?",
        sender: "user",
        timestamp: new Date(Date.now() - 1000 * 60 * 60), // 1 час назад
      },
      {
        id: "m2",
        text: "Привет! У меня всё отлично, спасибо за вопрос! Как дела у вас? Чем могу помочь?",
        sender: "ai",
        timestamp: new Date(Date.now() - 1000 * 60 * 58),
      },
      {
        id: "m3",
        text: "Можешь помочь мне изучить React Native?",
        sender: "user",
        timestamp: new Date(Date.now() - 1000 * 60 * 55),
      },
      {
        id: "m4",
        text: "Конечно! Я помогу вам с изучением React Native. React Native - это отличный фреймворк для создания мобильных приложений. С чего хотели бы начать?",
        sender: "ai",
        timestamp: new Date(Date.now() - 1000 * 60 * 53),
      },
      {
        id: "m5",
        text: "Расскажи про основные компоненты",
        sender: "user",
        timestamp: new Date(Date.now() - 1000 * 60 * 50),
      },
      {
        id: "m6",
        text: "Основные компоненты React Native включают:\n\n• View - базовый контейнер\n• Text - для отображения текста\n• ScrollView - прокручиваемый контент\n• FlatList - эффективные списки\n• TouchableOpacity - кликабельные элементы\n• Image - изображения\n• TextInput - поля ввода\n\nЭти компоненты составляют основу любого приложения!",
        sender: "ai",
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
      },
    ],
  },
  {
    id: "2",
    title: "Помощь с программированием",
    lastMessage: "Используйте async/await для асинхронных операций",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 часа назад
    messages: [
      {
        id: "m7",
        text: "Как правильно работать с API в React Native?",
        sender: "user",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
      },
      {
        id: "m8",
        text: "Для работы с API в React Native рекомендую:\n\n1. Использовать fetch() или axios\n2. Применять async/await\n3. Обрабатывать ошибки с try/catch\n4. Показывать загрузку пользователю\n\nПример:\n```js\ntry {\n  const response = await fetch(url);\n  const data = await response.json();\n} catch (error) {\n  console.error(error);\n}\n```",
        sender: "ai",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2.5),
      },
      {
        id: "m9",
        text: "А как обрабатывать состояние загрузки?",
        sender: "user",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2.2),
      },
      {
        id: "m10",
        text: "Используйте async/await для асинхронных операций и состояние для отслеживания загрузки:\n\n```js\nconst [loading, setLoading] = useState(false);\n\nconst fetchData = async () => {\n  setLoading(true);\n  // API запрос\n  setLoading(false);\n};\n```",
        sender: "ai",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      },
    ],
  },
  {
    id: "3",
    title: "Дизайн и UI",
    lastMessage: "Flexbox - основа компоновки в React Native",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 день назад
    messages: [
      {
        id: "m11",
        text: "Как создать красивый интерфейс?",
        sender: "user",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 25),
      },
      {
        id: "m12",
        text: "Для создания красивого UI в React Native:\n\n• Изучите Flexbox для компоновки\n• Используйте StyleSheet для стилей\n• Применяйте согласованную цветовую схему\n• Добавляйте тени и скругления\n• Обеспечьте адаптивность\n• Тестируйте на разных устройствах",
        sender: "ai",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24.5),
      },
      {
        id: "m13",
        text: "Расскажи подробнее про Flexbox",
        sender: "user",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24.2),
      },
      {
        id: "m14",
        text: 'Flexbox - основа компоновки в React Native:\n\n• flexDirection: "row" | "column"\n• justifyContent: выравнивание по основной оси\n• alignItems: выравнивание по поперечной оси\n• flex: пропорциональное распределение\n\nПример:\n```js\n{\n  flex: 1,\n  flexDirection: "column",\n  justifyContent: "center",\n  alignItems: "center"\n}\n```',
        sender: "ai",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      },
    ],
  },
  {
    id: "4",
    title: "Отладка приложений",
    lastMessage: "React Native Debugger - отличный инструмент!",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 дня назад
    messages: [
      {
        id: "m15",
        text: "Как отлаживать React Native приложения?",
        sender: "user",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 49),
      },
      {
        id: "m16",
        text: "Инструменты для отладки React Native:\n\n🔧 Flipper - официальный отладчик\n🌐 Chrome DevTools - для JS отладки\n📱 React Native Debugger - все в одном\n🐛 console.log - простая отладка\n⚡ Fast Refresh - мгновенные изменения\n\nДля начала рекомендую React Native Debugger!",
        sender: "ai",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48.5),
      },
      {
        id: "m17",
        text: "А что с производительностью?",
        sender: "user",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48.2),
      },
      {
        id: "m18",
        text: "React Native Debugger - отличный инструмент для мониторинга производительности! Также используйте:\n\n• React DevTools Profiler\n• Performance Monitor в настройках разработчика\n• Systrace для Android\n• Instruments для iOS",
        sender: "ai",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
      },
    ],
  },
  {
    id: "5",
    title: "Навигация в приложении",
    lastMessage: "React Navigation 6 - лучший выбор для навигации",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72), // 3 дня назад
    messages: [
      {
        id: "m19",
        text: "Как организовать навигацию?",
        sender: "user",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 73),
      },
      {
        id: "m20",
        text: "Для навигации в React Native используйте React Navigation:\n\n📚 Stack Navigator - для стековой навигации\n📑 Tab Navigator - для вкладок\n🔄 Drawer Navigator - для боковой панели\n🎯 Nested Navigation - вложенная навигация\n\nУстановка:\nnpm install @react-navigation/native",
        sender: "ai",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72.5),
      },
      {
        id: "m21",
        text: "А какую версию лучше использовать?",
        sender: "user",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72.2),
      },
      {
        id: "m22",
        text: "React Navigation 6 - лучший выбор для новых проектов! Основные преимущества:\n\n✅ TypeScript поддержка\n✅ Лучшая производительность\n✅ Простой API\n✅ Активная поддержка\n✅ Отличная документация",
        sender: "ai",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72),
      },
    ],
  },
];
