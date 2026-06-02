# Phase 4 — Calendar View

---

## Overview

Two tabs: **Meetings** (event calendar) and **Horizons** (planning timeline).
Default view: month grid. Can switch to week.

---

## Step 4.1 — CalendarView (shell)

`src/components/calendar/CalendarView.tsx`

Layout:
```
┌─ [Month] [Week] tabs ────── [+ Add Meeting] ─┐
│                                               │
│  ← July 2026 →                               │
│                                               │
│  [MonthGrid or WeekGrid]                      │
└───────────────────────────────────────────────┘
```

State: `currentDate` (Date object), `viewMode: 'month' | 'week'`

Navigation: prev/next arrows change month or week respectively.

---

## Step 4.2 — MonthGrid

`src/components/calendar/MonthGrid.tsx`

Props: `{ year: number, month: number }`

Build a standard calendar grid:
- Header row: Mon Tue Wed Thu Fri Sat Sun
- 5-6 rows of day cells
- Each cell shows: day number + meeting cards for that day
- Today: highlighted cell background
- Days from prev/next month: muted text color

For each day, call `useMeetingStore().getMeetingsByDate(isoDateString)` and render `MeetingCard` for each result. If more than 2 meetings, show "+N more" link.

Use `date-fns` functions: `startOfMonth`, `endOfMonth`, `eachDayOfInterval`, `startOfWeek`, `format`.

---

## Step 4.3 — MeetingCard

`src/components/calendar/MeetingCard.tsx`

Props: `{ meeting: Meeting, compact?: boolean }`

- Compact (in month grid): colored pill with meeting title, time
- Full (in week view or detail): title, time range, participants avatars, location

Color per `meetingType`:
- sync → blue
- review → purple  
- partner → teal
- planning → amber
- other → gray

Click → opens meeting detail (inline expand or Sheet panel, your choice).

---

## Step 4.4 — AddMeetingModal

`src/components/calendar/AddMeetingModal.tsx`

Uses shadcn `Dialog`.

Form fields:
- Title* (Input)
- Date* (Calendar date picker)
- Start time* (Input type="time")
- End time* (Input type="time")
- Meeting type (Select)
- Participants (multi-select from team members)
- Location / URL (Input, optional)
- Description (Textarea, optional)

On submit: calls `useMeetingStore().addMeeting()`, closes.

---

## Step 4.5 — iCal Export

`src/utils/ical.ts`

```typescript
import { format } from 'date-fns'
import { Meeting } from '@/types'

function formatICalDate(date: string, time: string): string {
  // Returns "20260715T100000Z"
  return date.replace(/-/g, '') + 'T' + time.replace(':', '') + '00Z'
}

export function generateICalString(meetings: Meeting[]): string {
  const events = meetings.map((m) => {
    return [
      'BEGIN:VEVENT',
      `DTSTART:${formatICalDate(m.date, m.startTime)}`,
      `DTEND:${formatICalDate(m.date, m.endTime)}`,
      `SUMMARY:${m.title}`,
      m.description ? `DESCRIPTION:${m.description}` : '',
      m.location ? `LOCATION:${m.location}` : '',
      `UID:${m.id}@compath`,
      'END:VEVENT',
    ].filter(Boolean).join('\r\n')
  }).join('\r\n')

  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Compath//EN', events, 'END:VCALENDAR'].join('\r\n')
}

export function downloadICalFile(meetings: Meeting[], filename = 'compath-meetings.ics'): void {
  const content = generateICalString(meetings)
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
```

Add "Export .ics" button to CalendarView header. On click: `downloadICalFile(useMeetingStore.getState().meetings)`.

✅ Phase 4 complete — move to `docs/PHASE-5-DASHBOARD.md`

---

# Phase 5 — Dashboard View

---

## Overview

At-a-glance overview: task stats, upcoming deadlines, upcoming meetings, recent activity.

---

## Step 5.1 — StatsRow

`src/components/dashboard/StatsRow.tsx`

Four stat cards in a row:

| Card | Value | How to compute |
|------|-------|----------------|
| Total tasks | N | `tasks.length` |
| In progress | N | `tasks.filter(t => t.status === 'in_progress').length` |
| Done | N | `tasks.filter(t => t.status === 'done').length` |
| Blocked | N | `tasks.filter(t => t.status === 'blocked').length` |

Each card: big number, label below, colored icon (lucide-react).

---

## Step 5.2 — Horizon Progress

Below StatsRow, show progress per horizon:

For each horizon (Now, Next, Later, Vision):
- Label + `done/total` count
- Progress bar (colored per horizon)

---

## Step 5.3 — UpcomingList

`src/components/dashboard/UpcomingList.tsx`

Two columns side by side:

**Upcoming deadlines** (left):
- Tasks with `dueDate` in next 14 days, sorted by date
- Show: title, owner avatar, due date (relative: "in 3 days" using `date-fns/formatDistanceToNow`)
- Overdue tasks at the top in red

**Upcoming meetings** (right):
- `useMeetingStore().getUpcomingMeetings(5)`
- Show: title, date, time, meeting type badge

---

## Step 5.4 — ActivityFeed

`src/components/dashboard/ActivityFeed.tsx`

Recent changelog entries across all tasks.

Collect all `task.changelog` entries from all tasks, flatten, sort by `changedAt` descending, take top 20.

Display each entry:
```
[Avatar] Андрій changed status of "API Integration" from todo → in_progress · 2 hours ago
```

Use `date-fns/formatDistanceToNow` for relative time.

✅ Phase 5 complete — move to `docs/PHASE-6-POLISH.md`

---

# Phase 6 — Polish & Export

---

## Step 6.1 — Empty states

Create `src/components/shared/EmptyState.tsx`:

Props: `{ icon: LucideIcon, title: string, description?: string, action?: ReactNode }`

Use in:
- Each empty horizon column
- Empty calendar day
- Empty dashboard sections

---

## Step 6.2 — Loading and error states

Add `try/catch` around localStorage operations in stores. If localStorage is unavailable (e.g., private browsing), show a banner: "Data won't be saved in this session."

---

## Step 6.3 — JSON Backup / Restore

`src/utils/export.ts`

```typescript
export function exportAllData() {
  const data = {
    tasks: useTaskStore.getState().tasks,
    meetings: useMeetingStore.getState().meetings,
    team: useTeamStore.getState().members,
    exportedAt: new Date().toISOString(),
    version: '1.0',
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `compath-backup-${format(new Date(), 'yyyy-MM-dd')}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export function importData(jsonString: string) {
  const data = JSON.parse(jsonString)
  if (data.tasks) useTaskStore.setState({ tasks: data.tasks })
  if (data.meetings) useMeetingStore.setState({ meetings: data.meetings })
  if (data.team) useTeamStore.setState({ members: data.team })
}
```

Add to sidebar bottom: "Export data" and "Import data" (file input) buttons.

---

## Step 6.4 — Responsive check

The app is primarily desktop. Minimum supported width: 1024px.
Add a `<div>` that shows on screens below 768px: "Compath is designed for desktop. Please open on a larger screen."

---

## Step 6.5 — Final QA checklist

- [ ] Create task in each horizon → appears in correct column
- [ ] Change task status → dot color updates, changelog records change  
- [ ] Filter by owner → columns show only matching tasks
- [ ] Delete task → removed from board, selectedTaskId cleared
- [ ] Create meeting → appears on calendar
- [ ] Export .ics → downloads valid file (test import in Google Calendar)
- [ ] Export JSON → downloads file with all data
- [ ] Import JSON → restores all data
- [ ] Refresh page → all data persists (localStorage)
- [ ] Board → Calendar → Dashboard navigation works
- [ ] No TypeScript errors (`yarn tsc --noEmit`)
- [ ] No console errors in browser

---

## Step 6.6 — Deploy to Vercel

```bash
# Install Vercel CLI
yarn global add vercel

# Deploy
vercel
```

Or connect GitHub repo to vercel.com — auto-deploys on every push to main.

Set build command: `yarn build`
Set output directory: `dist`

✅ MVP complete.

---

## Migration to Supabase (future reference)

When ready, the migration path:

1. Create Supabase project, run SQL to create `tasks`, `meetings`, `team_members` tables
2. Replace `persist` middleware in each store with Supabase client calls
3. Add auth: wrap `<App>` with `<SessionProvider>`, add login page
4. Add Row Level Security: each user sees only their org's data
5. Components stay unchanged

The type definitions in `src/types/index.ts` map directly to Supabase table columns.
