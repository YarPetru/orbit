# Phase 2 — Zustand Stores

> Implement all three stores before building any UI.
> All stores use Zustand `persist` middleware with localStorage.

---

## Step 2.1 — Task Store

Create `src/stores/useTaskStore.ts`:

```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Task, Horizon, TaskStatus, Priority, ChangelogEntry } from '@/types'
import { CATEGORIES } from '@/constants'

interface TaskFilters {
  ownerId: string | null
  category: string | null
  status: TaskStatus | null
  search: string
}

const DEFAULT_FILTERS: TaskFilters = {
  ownerId: null,
  category: null,
  status: null,
  search: '',
}

interface TaskStore {
  tasks: Task[]
  filters: TaskFilters
  selectedTaskId: string | null
  // CRUD
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'changelog'>) => void
  updateTask: (id: string, updates: Partial<Task>, changedBy?: string) => void
  deleteTask: (id: string) => void
  // Selection
  selectTask: (id: string | null) => void
  // Filters
  setFilter: <K extends keyof TaskFilters>(key: K, value: TaskFilters[K]) => void
  clearFilters: () => void
  // Computed
  getTasksByHorizon: (horizon: Horizon) => Task[]
  getFilteredTasks: () => Task[]
  getTaskById: (id: string) => Task | undefined
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: [],
      filters: DEFAULT_FILTERS,
      selectedTaskId: null,

      addTask: (taskData) => {
        const newTask: Task = {
          ...taskData,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          changelog: [],
        }
        set((s) => ({ tasks: [...s.tasks, newTask] }))
      },

      updateTask: (id, updates, changedBy = 'current-user') => {
        set((s) => ({
          tasks: s.tasks.map((t) => {
            if (t.id !== id) return t
            const entries: ChangelogEntry[] = Object.entries(updates).map(([field, newValue]) => ({
              field,
              oldValue: String((t as any)[field] ?? ''),
              newValue: String(newValue ?? ''),
              changedBy,
              changedAt: new Date().toISOString(),
            }))
            return {
              ...t,
              ...updates,
              updatedAt: new Date().toISOString(),
              changelog: [...t.changelog, ...entries],
            }
          }),
        }))
      },

      deleteTask: (id) => {
        set((s) => ({
          tasks: s.tasks.filter((t) => t.id !== id),
          selectedTaskId: s.selectedTaskId === id ? null : s.selectedTaskId,
        }))
      },

      selectTask: (id) => set({ selectedTaskId: id }),

      setFilter: (key, value) => set((s) => ({ filters: { ...s.filters, [key]: value } })),

      clearFilters: () => set({ filters: DEFAULT_FILTERS }),

      getTasksByHorizon: (horizon) => {
        const { tasks, filters } = get()
        return tasks
          .filter((t) => t.horizon === horizon)
          .filter((t) => !filters.ownerId || t.ownerId === filters.ownerId)
          .filter((t) => !filters.category || t.category === filters.category)
          .filter((t) => !filters.status || t.status === filters.status)
          .filter((t) => !filters.search || t.title.toLowerCase().includes(filters.search.toLowerCase()))
      },

      getFilteredTasks: () => {
        const { tasks, filters } = get()
        return tasks
          .filter((t) => !filters.ownerId || t.ownerId === filters.ownerId)
          .filter((t) => !filters.category || t.category === filters.category)
          .filter((t) => !filters.status || t.status === filters.status)
          .filter((t) => !filters.search || t.title.toLowerCase().includes(filters.search.toLowerCase()))
      },

      getTaskById: (id) => get().tasks.find((t) => t.id === id),
    }),
    { name: 'compath-tasks' }
  )
)
```

## Step 2.2 — Meeting Store

Create `src/stores/useMeetingStore.ts`:

```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Meeting } from '@/types'
import { format, getYear, getMonth } from 'date-fns'

interface MeetingStore {
  meetings: Meeting[]
  addMeeting: (meeting: Omit<Meeting, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateMeeting: (id: string, updates: Partial<Meeting>) => void
  deleteMeeting: (id: string) => void
  getMeetingsByDate: (date: string) => Meeting[]
  getMeetingsByMonth: (year: number, month: number) => Meeting[]
  getUpcomingMeetings: (limit?: number) => Meeting[]
}

export const useMeetingStore = create<MeetingStore>()(
  persist(
    (set, get) => ({
      meetings: [],

      addMeeting: (data) => {
        const meeting: Meeting = {
          ...data,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        set((s) => ({ meetings: [...s.meetings, meeting] }))
      },

      updateMeeting: (id, updates) => {
        set((s) => ({
          meetings: s.meetings.map((m) =>
            m.id === id ? { ...m, ...updates, updatedAt: new Date().toISOString() } : m
          ),
        }))
      },

      deleteMeeting: (id) => set((s) => ({ meetings: s.meetings.filter((m) => m.id !== id) })),

      getMeetingsByDate: (date) => get().meetings.filter((m) => m.date === date),

      getMeetingsByMonth: (year, month) =>
        get().meetings.filter((m) => {
          const d = new Date(m.date)
          return getYear(d) === year && getMonth(d) === month
        }),

      getUpcomingMeetings: (limit = 5) => {
        const today = format(new Date(), 'yyyy-MM-dd')
        return get()
          .meetings.filter((m) => m.date >= today)
          .sort((a, b) => a.date.localeCompare(b.date))
          .slice(0, limit)
      },
    }),
    { name: 'compath-meetings' }
  )
)
```

## Step 2.3 — Team Store

Create `src/stores/useTeamStore.ts`:

```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { TeamMember } from '@/types'
import { INITIAL_TEAM } from '@/constants'

interface TeamStore {
  members: TeamMember[]
  addMember: (member: Omit<TeamMember, 'id'>) => void
  updateMember: (id: string, updates: Partial<TeamMember>) => void
  deleteMember: (id: string) => void
  getMemberById: (id: string) => TeamMember | undefined
}

export const useTeamStore = create<TeamStore>()(
  persist(
    (set, get) => ({
      // Seed with initial team if empty — handled by onRehydrateStorage or init check
      members: INITIAL_TEAM,

      addMember: (data) => {
        const member: TeamMember = { ...data, id: crypto.randomUUID() }
        set((s) => ({ members: [...s.members, member] }))
      },

      updateMember: (id, updates) =>
        set((s) => ({ members: s.members.map((m) => (m.id === id ? { ...m, ...updates } : m)) })),

      deleteMember: (id) => set((s) => ({ members: s.members.filter((m) => m.id !== id) })),

      getMemberById: (id) => get().members.find((m) => m.id === id),
    }),
    { name: 'compath-team' }
  )
)
```

## Step 2.4 — Verify stores

In `src/App.tsx` temporarily add a console.log to confirm stores initialize:

```typescript
import { useTaskStore } from '@/stores/useTaskStore'
// In component: console.log(useTaskStore.getState())
```

Check browser DevTools → Application → Local Storage:
- `compath-tasks` key should exist (empty array)
- `compath-meetings` key should exist
- `compath-team` key should have 3 members

Remove the console.log after verification.

✅ Phase 2 complete — move to `docs/PHASE-3-BOARD.md`
