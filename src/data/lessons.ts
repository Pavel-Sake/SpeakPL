
  interface Lesson {
    id: number
    topicId: number
    russian: string
    polish: string
  }

export const lessons: Lesson[] = [
  // Основные фразы
  {
    id: 1,
    topicId: 1,
    russian: 'Привет!',
    polish: 'Cześć!',
  },
  {
    id: 2,
    topicId: 1,
    russian: 'Доброе утро!',
    polish: 'Dzień dobry!',
  },
  {
    id: 3,
    topicId: 1,
    russian: 'Как дела?',
    polish: 'Jak się masz?',
  },
  {
    id: 4,
    topicId: 1,
    russian: 'Спасибо!',
    polish: 'Dziękuję!',
  },
  {
    id: 5,
    topicId: 1,
    russian: 'До свидания!',
    polish: 'Do widzenia!',
  },

  // Знакомство
  {
    id: 6,
    topicId: 2,
    russian: 'Меня зовут Павел.',
    polish: 'Mam na imię Paweł.',
  },
  {
    id: 7,
    topicId: 2,
    russian: 'Я из России.',
    polish: 'Jestem z Rosji.',
  },
  {
    id: 8,
    topicId: 2,
    russian: 'Очень приятно!',
    polish: 'Miło mi!',
  }
]
