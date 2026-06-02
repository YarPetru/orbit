# Phase 1 — Project Setup

> Run all commands with **yarn**. Do not use npm.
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
yarn add zustand react-router-dom date-fns

# Tailwind CSS v4 (Vite + PostCSS)
yarn add -D tailwindcss @tailwindcss/postcss postcss

# shadcn/ui peer utilities
yarn add class-variance-authority clsx tailwind-merge lucide-react

# Vite path alias (@/*)
yarn add -D @types/node
```

Create `postcss.config.js`:

```js
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
```

In `src/index.css` start with:

```css
@import 'tailwindcss';
```

> **Note:** Do **not** run `tailwindcss init -p` — that is the Tailwind v3 flow. v4 uses PostCSS plugin `@tailwindcss/postcss` and CSS `@import`, not `tailwind.config.js` by default.

## Step 1.3 — Configure TypeScript paths (before shadcn)

shadcn validates the `@/*` alias during `init`. Configure paths **before** running shadcn.

In root `tsconfig.json`:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}
```

In `tsconfig.app.json` (same `paths` under `compilerOptions`):

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

> Do **not** set `"ignoreDeprecations": "6.0"` — the IDE JSON schema (TypeScript 5.x) rejects it. `paths` works without deprecated `baseUrl` in TypeScript 6.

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

## Step 1.4 — Initialize shadcn/ui

### CLI: Yarn Classic vs Berry

| Yarn version | How to run shadcn |
|--------------|-------------------|
| **Berry (2+)** | `yarn dlx shadcn@latest init` |
| **Classic (1.x)** | `yarn add -D shadcn@latest` then `yarn shadcn init` |

This project uses **Yarn Classic** — install the CLI as a dev dependency and invoke it via `yarn shadcn`.

```bash
yarn add -D shadcn@latest
yarn shadcn init --defaults
```

Non-interactive defaults (`--defaults`) are fine for MVP. The CLI will:

- Detect **Vite** + **Tailwind v4**
- Create `components.json`
- Create `src/lib/utils.ts` and first UI files
- Update `src/index.css` with shadcn theme imports (`shadcn/tailwind.css`, CSS variables, etc.)
- Install extra deps (`@base-ui/react`, `tw-animate-css`, `@fontsource-variable/geist`, …)

To pick options manually instead of defaults:

```bash
yarn shadcn init
```

Typical choices today: style **base-nova**, base color **neutral**, CSS variables **yes**.

### Add components

```bash
yarn shadcn add button dialog select input textarea badge separator sheet tooltip popover calendar -y
```

On Yarn Berry, replace `yarn shadcn` with `yarn dlx shadcn@latest` in every command above.

### TooltipProvider

The `tooltip` component requires a root provider. Wrap the app shell (e.g. in `Layout.tsx`):

```tsx
import { TooltipProvider } from '@/components/ui/tooltip'

export function Layout() {
  return (
    <TooltipProvider>
      {/* sidebar + <Outlet /> */}
    </TooltipProvider>
  )
}
```

## Step 1.5 — Create folder structure

Create empty folders (optional `.gitkeep` so Git tracks them before files exist):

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
- Wrap with `<TooltipProvider>` (see Step 1.4)

`src/components/shared/Sidebar.tsx`:
- App name "Compath" at top with a compass icon (lucide-react: `Compass`)
- Navigation links: Board (`/board`), Calendar (`/calendar`), Dashboard (`/dashboard`)
- Icons: `Columns3` for Board, `CalendarDays` for Calendar, `LayoutDashboard` for Dashboard
- Active link highlighted (use `NavLink` from react-router-dom)
- Bottom: version label "MVP v0.1"
- Style: dark sidebar (`bg-slate-900 text-slate-100`)

## Step 1.10 — Verify

```bash
yarn build   # no TypeScript errors
yarn dev
```

Expected result:
- App loads at http://localhost:5173 (or next free port)
- Sidebar visible with three nav links
- Navigating between routes works
- No TypeScript errors

✅ Phase 1 complete — move to `docs/PHASE-2-STORES.md`
