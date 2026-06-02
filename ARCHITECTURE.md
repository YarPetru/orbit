# Compath — Architecture & Types

---

## Data Model

### Task

```typescript
// src/types/index.ts

export type Horizon = 'now' | 'next' | 'later' | 'vision'
export type TaskStatus = 'todo' | 'in_progress' | 'done' | 'blocked'
export type Priority = 'high' | 'medium' | 'low'

export interface Task {
  id: string                    // crypto.randomUUID()
  title: string
  description: string
  horizon: Horizon
  status: TaskStatus
  priority: Priority
  category: string              // one of CATEGORIES constant
  ownerId: string               // references TeamMember.id
  dueDate: string | null        // ISO date string "2026-09-30"
  links: TaskLink[]
  tags: string[]
  createdAt: string             // ISO datetime
  updatedAt: string             // ISO datetime
  changelog: ChangelogEntry[]
}

export interface TaskLink {
  label: string
  url: string
}

export interface ChangelogEntry {
  field: string
  oldValue: string
  newValue: string
  changedBy: string             // TeamMember.id
  changedAt: string             // ISO datetime
}
```

### Meeting

```typescript
export type MeetingType = 'sync' | 'review' | 'partner' | 'planning' | 'other'

export interface Meeting {
  id: string
  title: string
  date: string                  // ISO date string "2026-07-15"
  startTime: string             // "10:00"
  endTime: string               // "11:00"
  participantIds: string[]      // TeamMember.id[]
  location: string              // room name or video call URL
  description: string
  meetingType: MeetingType
  links: TaskLink[]
  createdAt: string
  updatedAt: string
}
```

### Team Member

```typescript
export interface TeamMember {
  id: string
  name: string
  role: string                  // "Product", "Dev", "Partner", etc.
  avatarColor: string           // tailwind color name: "blue", "teal", "purple"
}
```

---

## Constants

```typescript
// src/constants/index.ts

export const HORIZONS: Record<Horizon, { label: string; description: string; color: string }> = {
  now:    { label: 'Зараз',    description: 'Поточний квартал',  color: 'blue'   },
  next:   { label: 'Наступне', description: 'Пів року',          color: 'teal'   },
  later:  { label: 'Пізніше',  description: 'Рік',               color: 'purple' },
  vision: { label: 'Бачення',  description: '1+ рік',            color: 'gray'   },
}

export const STATUSES: Record<TaskStatus, { label: string; color: string }> = {
  todo:        { label: 'Не почато',  color: 'gray'   },
  in_progress: { label: 'В процесі', color: 'blue'   },
  done:        { label: 'Готово',     color: 'green'  },
  blocked:     { label: 'Заблок.',    color: 'red'    },
}

export const PRIORITIES: Record<Priority, { label: string; color: string }> = {
  high:   { label: 'Високий',  color: 'red'    },
  medium: { label: 'Середній', color: 'amber'  },
  low:    { label: 'Низький',  color: 'gray'   },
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
  sync:     'Синк',
  review:   'Огляд',
  partner:  'Партнер',
  planning: 'Планування',
  other:    'Інше',
}

// Seed team — replace with real people
export const INITIAL_TEAM: TeamMember[] = [
  { id: 'tm-1', name: 'Андрій',  role: 'Product',  avatarColor: 'blue'   },
  { id: 'tm-2', name: 'Марія',   role: 'Dev',      avatarColor: 'purple' },
  { id: 'tm-3', name: 'Олег',    role: 'Partner',  avatarColor: 'teal'   },
]
```

---

## Zustand Stores

### Task Store

```typescript
// src/stores/useTaskStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Task, Horizon, TaskStatus } from '@/types'

interface TaskFilters {
  ownerId: string | null
  category: string | null
  status: TaskStatus | null
  horizon: Horizon | null
  search: string
}

interface TaskStore {
  tasks: Task[]
  filters: TaskFilters
  // CRUD
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'changelog'>) => void
  updateTask: (id: string, updates: Partial<Task>) => void
  deleteTask: (id: string) => void
  // Filters
  setFilter: (key: keyof TaskFilters, value: string | null) => void
  clearFilters: () => void
  // Selectors
  getTasksByHorizon: (horizon: Horizon) => Task[]
  getFilteredTasks: () => Task[]
}

// Implementation note for Cursor:
// - use crypto.randomUUID() for IDs
// - set createdAt/updatedAt to new Date().toISOString()
// - on updateTask, append to changelog and update updatedAt
// - persist key: 'compath-tasks'
```

### Meeting Store

```typescript
// src/stores/useMeetingStore.ts
// Same pattern as TaskStore but for Meeting type
// persist key: 'compath-meetings'

interface MeetingStore {
  meetings: Meeting[]
  addMeeting: (meeting: Omit<Meeting, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateMeeting: (id: string, updates: Partial<Meeting>) => void
  deleteMeeting: (id: string) => void
  getMeetingsByDate: (date: string) => Meeting[]          // date: "2026-07-15"
  getMeetingsByMonth: (year: number, month: number) => Meeting[]
}
```

### Team Store

```typescript
// src/stores/useTeamStore.ts
// persist key: 'compath-team'
// Seed with INITIAL_TEAM on first load (check if empty)

interface TeamStore {
  members: TeamMember[]
  addMember: (member: Omit<TeamMember, 'id'>) => void
  updateMember: (id: string, updates: Partial<TeamMember>) => void
  deleteMember: (id: string) => void
  getMemberById: (id: string) => TeamMember | undefined
}
```

---

## Routing

```typescript
// src/App.tsx routes:
// /          → redirect to /board
// /board     → BoardView
// /calendar  → CalendarView
// /dashboard → DashboardView
```

---

## localStorage Migration Path (future)

When migrating to Supabase, the only change needed is replacing the Zustand `persist` middleware with Supabase calls. Component code stays identical.

```typescript
// MVP (now):
export const useTaskStore = create(persist(storeDefinition, { name: 'compath-tasks' }))

// After migration (future):
// Replace persist() with custom Supabase middleware or
// wrap store actions with Supabase client calls
// Components import from the same useTaskStore — no changes needed
```
