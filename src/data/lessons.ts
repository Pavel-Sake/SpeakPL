import { type Lesson } from '../types/types'
import { lesson1 } from './lesson1'
import { lesson2 } from './lesson2'
import { lesson2Words } from './lesson3'

type LessonsByTopic = {
  [topicId: string]: Lesson[]
}

// key: topicId, value: array of lessons

export const lessons: LessonsByTopic = { '1': lesson1, '2': lesson2, '3': lesson2Words }
