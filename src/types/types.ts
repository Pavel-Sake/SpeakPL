export enum LANGUAGE {
  POLISH = 'polish',
  RUSSIAN = 'russian',
  ENGLISH = 'english',
}

export enum LOCALE {
  POLISH = 'pl-PL',
  RUSSIAN = 'ru-RU',
  ENGLISH = 'en-US',
}

export interface Lesson {
  id: number
  russian: string
  polish: string
}