import { Outlet } from 'react-router-dom'

import { Sidebar } from '@/components/shared/Sidebar'
import { TooltipProvider } from '@/components/ui/tooltip'

export function Layout() {
  return (
    <TooltipProvider>
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <main className="min-w-0 flex-1 overflow-y-auto bg-background p-6">
          <Outlet />
        </main>
      </div>
    </TooltipProvider>
  )
}
