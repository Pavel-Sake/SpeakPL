import { type Lesson } from '../types/types'
import { lesson1 } from './lesson1'
import { lesson2 } from './lesson2'
import { lesson2Words } from './lesson3'
import { lesson4 } from './lesson4'
import { lesson5 } from './lesson5'
import { lesson6 } from './lesson6'
import { lesson7 } from './lesson7'

type LessonsByTopic = {
  [topicId: string]: Lesson[]
}

// key: topicId, value: array of lessons

export const lessons: LessonsByTopic = {
  '1': lesson1,
  '2': lesson2,
  '3': lesson2Words,
  '4': lesson4,
  '5': lesson5,
  '6': lesson6,
  '7': lesson7
}
