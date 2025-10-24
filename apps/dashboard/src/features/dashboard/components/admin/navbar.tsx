import useDashboard from '@/features/dashboard/stores/dashboard'
import { SidebarMobile } from './sidebar'
import { UserNav } from './user-nav'

export function Navbar() {
  const title = useDashboard(state => state.title)

  return (
    <header className="sticky top-0 z-10 w-full bg-background/95 border-b backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-4 sm:mx-8 flex h-14 items-center">
        <div className="flex items-center space-x-4 lg:space-x-0">
          <SidebarMobile />
          <h1 className="font-bold">{title}</h1>
        </div>
        <div className="flex flex-1 items-center justify-end">
          <UserNav />
        </div>
      </div>
    </header>
  )
}
