# Compath — Project Plan for Cursor

> Internal partner roadmap & calendar tool.
> Stack: React 18 + TypeScript + Zustand + localStorage + shadcn/ui + Tailwind CSS
> Package manager: yarn

---

## What We're Building

A single-page app with three views:
1. **Board** — Kanban-style roadmap with 4 planning horizons
2. **Calendar** — Monthly/weekly meeting calendar with iCal export
3. **Dashboard** — Stats, upcoming deadlines, recent activity

Data lives in `localStorage` for MVP. Migration to Supabase planned after MVP.

---

## Implementation Order

Build in this exact sequence. Complete each phase before starting the next.
Each phase has its own instruction file in `/docs`.

| Phase | What | File |
|-------|------|------|
| 1 | Project setup & routing | `docs/PHASE-1-SETUP.md` |
| 2 | Types & Zustand stores | `docs/PHASE-2-STORES.md` |
| 3 | Board view | `docs/PHASE-3-BOARD.md` |
| 4 | Calendar view | `docs/PHASE-4-CALENDAR.md` |
| 5 | Dashboard view | `docs/PHASE-5-DASHBOARD.md` |
| 6 | Polish & export | `docs/PHASE-6-POLISH.md` |

---

## Folder Structure (final)

```
compath/
├── src/
│   ├── components/
│   │   ├── board/
│   │   │   ├── BoardView.tsx          # Main board layout
│   │   │   ├── HorizonColumn.tsx      # Single horizon column
│   │   │   ├── TaskCard.tsx           # Task card (compact)
│   │   │   ├── TaskDetail.tsx         # Side panel with full task info
│   │   │   ├── AddTaskModal.tsx       # Modal: create/edit task
│   │   │   └── FilterBar.tsx          # Owner / category / status filters
│   │   ├── calendar/
│   │   │   ├── CalendarView.tsx       # Calendar layout switcher
│   │   │   ├── MonthGrid.tsx          # Month grid view
│   │   │   ├── WeekGrid.tsx           # Week view
│   │   │   ├── MeetingCard.tsx        # Meeting event block
│   │   │   └── AddMeetingModal.tsx    # Modal: create meeting
│   │   ├── dashboard/
│   │   │   ├── DashboardView.tsx      # Dashboard layout
│   │   │   ├── StatsRow.tsx           # Summary counters
│   │   │   ├── UpcomingList.tsx       # Deadlines + meetings
│   │   │   └── ActivityFeed.tsx       # Recent changes
│   │   └── shared/
│   │       ├── Layout.tsx             # App shell: sidebar + content
│   │       ├── Sidebar.tsx            # Navigation sidebar
│   │       ├── Avatar.tsx             # User avatar circle
│   │       ├── StatusBadge.tsx        # Colored status pill
│   │       ├── PriorityBadge.tsx      # Priority indicator
│   │       └── EmptyState.tsx         # Empty column/view placeholder
│   ├── stores/
│   │   ├── useTaskStore.ts            # Tasks CRUD + filters
│   │   ├── useMeetingStore.ts         # Meetings CRUD
│   │   └── useTeamStore.ts            # Team members list
│   ├── types/
│   │   └── index.ts                   # All shared TypeScript types
│   ├── utils/
│   │   ├── ical.ts                    # iCal (.ics) file generator
│   │   ├── storage.ts                 # localStorage helpers
│   │   └── dates.ts                   # Date formatting helpers
│   ├── hooks/
│   │   ├── useFilters.ts              # Filter state + logic
│   │   └── useLocalStorage.ts         # Generic localStorage hook
│   ├── constants/
│   │   └── index.ts                   # HORIZONS, STATUSES, CATEGORIES, TEAM
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── docs/
│   ├── PHASE-1-SETUP.md
│   ├── PHASE-2-STORES.md
│   ├── PHASE-3-BOARD.md
│   ├── PHASE-4-CALENDAR.md
│   ├── PHASE-5-DASHBOARD.md
│   └── PHASE-6-POLISH.md
├── PLAN.md                            # ← this file
├── ARCHITECTURE.md
├── README.md
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── vite.config.ts
```

---

## Key Decisions

- **No backend in MVP** — all data in localStorage via Zustand `persist` middleware
- **Zustand persist** — wraps stores with automatic localStorage sync; migration to Supabase = replace persist adapter only
- **shadcn/ui** — components live in `src/components/ui/`, fully owned by the project
- **yarn** — package manager throughout; never use npm or npx directly (use `yarn dlx`)
- **date-fns** — date library; no dayjs, no moment
- **react-router-dom v6** — client-side routing
- **No drag-and-drop in MVP** — status/horizon changes via dropdown in TaskDetail panel

---

## Environment

```
Node.js: 18+
yarn: 4.x (berry) or 1.22.x (classic) — either works
Vite: 5.x
React: 18.x
TypeScript: 5.x
```
