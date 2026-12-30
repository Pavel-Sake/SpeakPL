import {
  MessageCircle,
  MessageSquare,
  CircleHelp,
  Users,
  Numbers
} from '@lucide/vue'

interface Topic {
  id: number
  title: string
  description: string
  icon: typeof MessageCircle
  color: string
  count: number
}

export const topics: Topic[] = [
  {
    id: 1,
    title: 'Приветствия',
    description: 'Приветствие, прощание и благодарность',
    icon: MessageCircle,
    color: 'pink',
    count: 5,
  },
  {
    id: 2,
    title: 'Знакомство',
    description: 'Учимся знакомиться и рассказывать о себе',
    icon: Users,
    color: 'purple',
    count: 5,
  },
  {
    id: 3,
    title: 'Цифры и числа 1-20',
    description: 'Учимся считать и называть числа',
    icon: Numbers,
    color: 'orange',
    count: 5,
  },
  {
    id: 4,
    title: 'BYĆ: утверждения',
    description: '',
    icon: MessageSquare,
    color: 'purple',
    count: 5,
  },
  {
    id: 5,
    title: 'BYĆ: вопросы',
    description: 'Общение в повседневной жизни',
    icon: CircleHelp,
    color: 'blue',
    count: 5,
  },
  {
    id: 6,
    title: 'MIEĆ: утверждения',
    description: '',
    icon: MessageSquare,
    color: 'purple',
    count: 5,
  },
  {
    id: 7,
    title: 'MIEĆ: вопросы',
    description: '',
    icon: CircleHelp,
    color: 'blue',
    count: 5,
  },
]
