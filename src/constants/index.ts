import type { Horizon, MeetingType, Priority, TaskStatus, TeamMember } from '@/types'

export const HORIZONS: Record<Horizon, { label: string; description: string; color: string }> = {
  now: { label: 'Зараз', description: 'Поточний квартал', color: 'blue' },
  next: { label: 'Наступне', description: 'Пів року', color: 'teal' },
  later: { label: 'Пізніше', description: 'Рік', color: 'purple' },
  vision: { label: 'Бачення', description: '1+ рік', color: 'gray' },
}

export const STATUSES: Record<TaskStatus, { label: string; color: string }> = {
  todo: { label: 'Не почато', color: 'gray' },
  in_progress: { label: 'В процесі', color: 'blue' },
  done: { label: 'Готово', color: 'green' },
  blocked: { label: 'Заблок.', color: 'red' },
}

export const PRIORITIES: Record<Priority, { label: string; color: string }> = {
  high: { label: 'Високий', color: 'red' },
  medium: { label: 'Середній', color: 'amber' },
  low: { label: 'Низький', color: 'gray' },
}

export const CATEGORIES = [
  'Розробка',
  'Продукт',
  'Маркетинг',
  'Партнери',
  'Дизайн',
  'Продажі',
  'Інфраструктура',
] as const

export const MEETING_TYPES: Record<MeetingType, string> = {
  sync: 'Синк',
  review: 'Огляд',
  partner: 'Партнер',
  planning: 'Планування',
  other: 'Інше',
}

export const INITIAL_TEAM: TeamMember[] = [
  { id: 'tm-1', name: 'Андрій', role: 'Product', avatarColor: 'blue' },
  { id: 'tm-2', name: 'Марія', role: 'Dev', avatarColor: 'purple' },
  { id: 'tm-3', name: 'Олег', role: 'Partner', avatarColor: 'teal' },
]
