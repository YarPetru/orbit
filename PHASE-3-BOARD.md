# Phase 3 — Board View

> The main roadmap view. Four horizon columns, task cards, filters, task detail panel.
> No drag-and-drop in MVP — horizon/status changes via detail panel selects.

---

## Components to build (in this order)

1. `FilterBar`
2. `TaskCard`
3. `HorizonColumn`
4. `BoardView` (assembles columns + filter bar)
5. `TaskDetail` (side sheet)
6. `AddTaskModal`

---

## Step 3.1 — FilterBar

`src/components/board/FilterBar.tsx`

Props: none (reads from useTaskStore directly)

UI elements:
- Search input (shadcn `Input`) — filters by task title, debounce 300ms
- Owner select (shadcn `Select`) — options from `useTeamStore().members`, "All owners" default
- Category select — options from `CATEGORIES` constant, "All categories" default  
- Status select — options from `STATUSES` constant, "All statuses" default
- "Clear filters" button — shown only when any filter is active
- Task count: "Showing X of Y tasks" (small muted text)

Behavior: calls `useTaskStore().setFilter()` on each change

---

## Step 3.2 — TaskCard

`src/components/board/TaskCard.tsx`

Props:
```typescript
interface TaskCardProps {
  task: Task
  onClick: () => void
}
```

UI layout:
```
┌─────────────────────────────┐
│ [●] Title                    │  ← status dot + title
│                              │
│ [Category badge] [Owner avatar + name] │
│ [Priority badge]  [Due date if set]    │
└─────────────────────────────┘
```

- Status dot: colored circle (gray/blue/green/red) using `STATUSES[task.status].color`
- Category: small badge with muted background
- Owner: `Avatar` component (initials circle) + name from `useTeamStore().getMemberById()`
- Priority: only show if `high` (red badge) or `medium` (amber badge) — skip `low`
- Due date: show in red if overdue (before today), amber if within 7 days
- Card is fully clickable → calls `onClick`
- Hover: slight border color change

---

## Step 3.3 — HorizonColumn

`src/components/board/HorizonColumn.tsx`

Props:
```typescript
interface HorizonColumnProps {
  horizon: Horizon
}
```

UI:
- Header: horizon label (large), description (small muted), task count badge
- Progress bar: `done tasks / total tasks` percentage, colored bar
- List of `TaskCard` components (from `useTaskStore().getTasksByHorizon(horizon)`)
- Empty state: `EmptyState` component with "No tasks" message and "+ Add task" button
- "+ Add task" button at bottom → opens `AddTaskModal` with this horizon pre-selected

---

## Step 3.4 — BoardView

`src/components/board/BoardView.tsx`

Layout:
```
┌─ FilterBar ────────────────────────────────────┐
│                                                 │
├─ [Now] ─── [Next] ─── [Later] ─── [Vision] ───┤
│  column     column     column       column      │
└─────────────────────────────────────────────────┘
```

- Four columns in a CSS grid: `grid-cols-4 gap-4`
- Each column scrolls independently (`overflow-y-auto`)
- Clicking a task card calls `useTaskStore().selectTask(task.id)` which opens the side panel
- "+ New Task" button in the top right (global, opens modal with no pre-selected horizon)

---

## Step 3.5 — TaskDetail (side panel)

`src/components/board/TaskDetail.tsx`

Uses shadcn `Sheet` component (slides from right, 400px wide)

Opens when `useTaskStore().selectedTaskId` is not null.
Closes on: X button, clicking overlay, `selectTask(null)`.

Sections:

**Header**
- Title (editable inline — click to edit, `contentEditable` or input)
- Category badge
- Delete button (with confirmation)

**Status & Horizon**
- Status: four buttons (Не почато / В процесі / Готово / Заблок.) — selected one highlighted
- Horizon: `Select` dropdown — changes move the task to a different column

**Details**
- Priority: `Select` (High / Medium / Low)
- Owner: `Select` with team member avatars
- Due date: shadcn `Calendar` popover (date picker)
- Description: `Textarea` (auto-saves on blur)

**Links**
- List of existing links (label + url) with delete button
- "Add link" form: two inputs (label, url) + Add button

**Changelog** (collapsible)
- List of `ChangelogEntry` items sorted newest first
- Format: "[field] changed from [old] to [new] · [date]"

All changes call `useTaskStore().updateTask()` immediately (no save button).

---

## Step 3.6 — AddTaskModal

`src/components/board/AddTaskModal.tsx`

Uses shadcn `Dialog`.

Props:
```typescript
interface AddTaskModalProps {
  open: boolean
  onClose: () => void
  defaultHorizon?: Horizon
}
```

Form fields:
- Title* (required, Input)
- Horizon* (Select, pre-filled with `defaultHorizon`)
- Status (Select, default: 'todo')
- Priority (Select, default: 'medium')
- Owner* (Select, required)
- Category* (Select, required)
- Due date (Calendar popover, optional)
- Description (Textarea, optional)

On submit: validates required fields, calls `useTaskStore().addTask()`, closes modal.

---

## Step 3.7 — Shared: Avatar

`src/components/shared/Avatar.tsx`

Props:
```typescript
interface AvatarProps {
  member: TeamMember
  size?: 'sm' | 'md' | 'lg'  // sm=24px, md=32px, lg=40px
}
```

- Colored circle with member initials (first two letters of name)
- Background color from `member.avatarColor` → map to tailwind class
- Tooltip with full name on hover (shadcn `Tooltip`)

---

## Step 3.8 — Shared: StatusBadge and PriorityBadge

`src/components/shared/StatusBadge.tsx`
- Accepts `status: TaskStatus`
- Renders shadcn `Badge` with appropriate variant color

`src/components/shared/PriorityBadge.tsx`
- Accepts `priority: Priority`
- Renders a small colored dot + label

---

## Seed data for testing

After the Board is built, add seed tasks by calling the store directly in the browser console:

```javascript
// In browser console:
window.__useTaskStore = useTaskStore.getState()
// Or add a "Load demo data" button in the UI during development
```

Better: create `src/utils/seedData.ts` with 8-10 example tasks across all horizons, and a `loadSeedData()` function. Add a temporary "Load demo data" button to the BoardView header during development.

✅ Phase 3 complete — move to `docs/PHASE-4-CALENDAR.md`
