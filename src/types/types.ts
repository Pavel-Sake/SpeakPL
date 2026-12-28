export enum LANGUAGE {
  POLISH = 'polish',
  RUSSIAN = 'russian',
  ENGLISH = 'english',
}

export interface Lesson {
  id: number
  russian: string
  polish: string
}