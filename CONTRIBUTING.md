# Git Conventions — Orbit

> This file defines branch naming, commit message format, and workflow rules.
> Cursor must follow these conventions for all git operations.

---

## Branch Strategy

One active branch for the entire MVP:

```bash
git checkout -b feat/mvp
```

All development happens on `feat/mvp`.
Progress is tracked via commits, not branches.
Merge to `main` only when MVP is complete and stable.

---

## Commit Message Format

Pattern: `type(scope): short description`

```
feat(board): add HorizonColumn component
fix(store): correct task deletion logic
chore(deps): add zustand and date-fns
docs(phase-1): update setup instructions
style(sidebar): adjust active link color
refactor(task-store): extract filter helpers
```

### Types

| Type | When |
|------|------|
| `feat` | New component, feature, page |
| `fix` | Bug fix |
| `chore` | Dependencies, config, tooling |
| `docs` | MD files, comments |
| `style` | CSS, Tailwind classes, layout |
| `refactor` | Restructure without behavior change |

### Scope

Use the module or file name:
- `board`, `calendar`, `dashboard`
- `store`, `task-store`, `meeting-store`
- `sidebar`, `layout`, `shared`
- `deps`, `config`, `setup`

### Rules
- Lowercase throughout
- No period at the end
- Present tense: "add" not "added", "fix" not "fixed"
- Max 72 characters in subject line
- If more context needed — add body after blank line:

```
feat(board): add TaskDetail side panel

Opens on task card click. Shows status, owner, due date.
Changelog entries displayed in collapsible section.
```

---

## When to Commit

Commit at the end of every completed step from the phase docs.
One step = one commit. Do not batch multiple steps into one commit.

### Cursor instruction
After completing each numbered step, run:
```bash
git add .
git commit -m "type(scope): description"
```

---

## Commit Examples by Phase

### Phase 1 — Setup
```
chore(setup): initialize vite react-ts project
chore(deps): add zustand react-router-dom date-fns
chore(deps): add shadcn/ui and tailwind v4
chore(config): configure typescript paths alias
feat(layout): add Layout and Sidebar components
feat(routing): add react-router with board calendar dashboard routes
```

### Phase 2 — Stores
```
feat(store): add useTaskStore with persist middleware
feat(store): add useMeetingStore with date helpers
feat(store): add useTeamStore seeded with initial team
```

### Phase 3 — Board
```
feat(board): add FilterBar with owner category status filters
feat(board): add TaskCard component with status dot and badges
feat(board): add HorizonColumn with progress bar
feat(board): add BoardView with four horizon columns
feat(board): add TaskDetail side panel with changelog
feat(board): add AddTaskModal with form validation
```

### Phase 4 — Calendar
```
feat(calendar): add MonthGrid with date-fns helpers
feat(calendar): add MeetingCard compact and full variants
feat(calendar): add AddMeetingModal
feat(calendar): add ical export utility
```

### Phase 5 — Dashboard
```
feat(dashboard): add StatsRow with task counters
feat(dashboard): add horizon progress bars
feat(dashboard): add UpcomingList deadlines and meetings
feat(dashboard): add ActivityFeed from task changelogs
```

### Phase 6 — Polish
```
feat(shared): add EmptyState component
fix(storage): add try/catch for localStorage unavailable
feat(export): add JSON backup and restore
chore(deploy): configure vercel build settings
```

---

## .gitignore reminder

Make sure these are ignored (Node template handles it):
```
node_modules/
dist/
.env
.env.local
.DS_Store
```
