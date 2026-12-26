import {
  MessageCircle,
  Plane,
  House,
  Utensils,
  GraduationCap,
  Briefcase,
  ChevronRight,
  Trophy,
  Users,
} from 'lucide-vue-next'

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
    icon: GraduationCap,
    color: 'orange',
    count: 5,
  },
  {
    id: 4,
    title: 'Еда и напитки',
    description: 'Заказываем еду в ресторане',
    icon: Utensils,
    color: 'purple',
    count: 5,
  },
  {
    id: 5,
    title: 'Быт и жизнь',
    description: 'Общение в повседневной жизни',
    icon: House,
    color: 'blue',
    count: 5,
  },
]
