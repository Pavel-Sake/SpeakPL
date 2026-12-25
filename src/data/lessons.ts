export interface Lesson {
  id: number
  topicId: number
  russian: string
  polish: string
}

type LessonsByTopic = {
  [topicId: string]: Lesson[]
}

const lesson1: Lesson[] = [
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
  {
    id: 6,
    topicId: 1,
    russian: 'Хорошо, спасибо!',
    polish: 'Dobrze, dziękuję!',
  },
  {
    id: 7,
    topicId: 1,
    russian: 'Добрый вечер!',
    polish: 'Dobry wieczór!',
  },
  {
    id: 8,
    topicId: 1,
    russian: 'Спокойной ночи!',
    polish: 'Dobranoc!',
  },
  {
    id: 9,
    topicId: 1,
    russian: 'Пожалуйста',
    polish: 'Proszę',
  },
  {
    id: 10,
    topicId: 1,
    russian: 'Извините / Простите',
    polish: 'Przepraszam',
  },
  {
    id: 11,
    topicId: 1,
    russian: 'Пока!',
    polish: 'Pa!',
  },
  {
    id: 12,
    topicId: 1,
    russian: 'Да / Нет',
    polish: 'Tak / Nie',
  },
]

export const lessons: LessonsByTopic = { '1': lesson1 }
