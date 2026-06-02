import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { BoardView } from '@/components/board/BoardView'
import { CalendarView } from '@/components/calendar/CalendarView'
import { DashboardView } from '@/components/dashboard/DashboardView'
import { Layout } from '@/components/shared/Layout'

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
