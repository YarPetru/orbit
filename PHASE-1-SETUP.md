# Phase 1 — Project Setup

> Run all commands with yarn. Never use npm or npx.
> Complete this phase fully before moving to Phase 2.

---

## Step 1.1 — Initialize Vite project

```bash
yarn create vite compath --template react-ts
cd compath
yarn
```

## Step 1.2 — Install dependencies

```bash
# Core
yarn add zustand
yarn add react-router-dom
yarn add date-fns

# UI
yarn add -D tailwindcss postcss autoprefixer
yarn dlx tailwindcss init -p

# shadcn requires this
yarn add class-variance-authority clsx tailwind-merge
yarn add lucide-react
```

## Step 1.3 — Initialize shadcn/ui

```bash
yarn dlx shadcn@latest init
```

When prompted:
- Style: **Default**
- Base color: **Slate**
- CSS variables: **Yes**

Then install the components we need:

```bash
yarn dlx shadcn@latest add button
yarn dlx shadcn@latest add dialog
yarn dlx shadcn@latest add select
yarn dlx shadcn@latest add input
yarn dlx shadcn@latest add textarea
yarn dlx shadcn@latest add badge
yarn dlx shadcn@latest add separator
yarn dlx shadcn@latest add sheet
yarn dlx shadcn@latest add tooltip
yarn dlx shadcn@latest add popover
yarn dlx shadcn@latest add calendar
```

## Step 1.4 — Configure TypeScript paths

In `tsconfig.json` add:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

In `vite.config.ts`:
```typescript
import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

Also: `yarn add -D @types/node`

## Step 1.5 — Create folder structure

Create all empty folders (with `.gitkeep`):

```
src/components/board/
src/components/calendar/
src/components/dashboard/
src/components/shared/
src/stores/
src/types/
src/utils/
src/hooks/
src/constants/
docs/
```

## Step 1.6 — Create types file

Create `src/types/index.ts` with all types from `ARCHITECTURE.md` — copy the full Data Model section exactly.

## Step 1.7 — Create constants file

Create `src/constants/index.ts` with all constants from `ARCHITECTURE.md` — copy the full Constants section exactly.

## Step 1.8 — Setup routing shell

Create `src/App.tsx`:

```tsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from '@/components/shared/Layout'
import { BoardView } from '@/components/board/BoardView'
import { CalendarView } from '@/components/calendar/CalendarView'
import { DashboardView } from '@/components/dashboard/DashboardView'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/board" replace />} />
          <Route path="board" element={<BoardView />} />
          <Route path="calendar" element={<CalendarView />} />
          <Route path="dashboard" element={<DashboardView />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
```

Create stub components for each view (just a `<div>` with the view name) so routing works before views are built.

## Step 1.9 — Create Layout and Sidebar

`src/components/shared/Layout.tsx`:
- Left sidebar (240px fixed width)
- Main content area (flex-1, overflow-y-auto)
- Use `<Outlet />` from react-router-dom for content

`src/components/shared/Sidebar.tsx`:
- App name "Compath" at top with a compass icon (lucide-react: `Compass`)
- Navigation links: Board (`/board`), Calendar (`/calendar`), Dashboard (`/dashboard`)
- Icons: `Columns3` for Board, `CalendarDays` for Calendar, `LayoutDashboard` for Dashboard
- Active link highlighted (use `NavLink` from react-router-dom)
- Bottom: version label "MVP v0.1"
- Style: dark sidebar (`bg-slate-900 text-slate-100`)

## Step 1.10 — Verify

```bash
yarn dev
```

Expected result:
- App loads at http://localhost:5173
- Sidebar visible with three nav links
- Navigating between routes works
- No TypeScript errors

✅ Phase 1 complete — move to `docs/PHASE-2-STORES.md`
