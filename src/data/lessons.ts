import { type Lesson } from '../types/types'
import { lesson1 } from './lesson1'

type LessonsByTopic = {
  [topicId: string]: Lesson[]
}


export const lessons: LessonsByTopic = { '1': lesson1 }
