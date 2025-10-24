import { IconArrowLeft } from '@tabler/icons-react'
import { Link, Outlet } from '@tanstack/react-router'
import { Button } from '@wiyora/ui/components/base/button'
import { Information } from './components/information'

export function Layout() {
  const hideButton = location.pathname === '/login' && new URLSearchParams(location.search).has('token')

  return (
    <main className="flex min-h-screen w-full">
      <Information />
      <div className="relative flex h-screen flex-1 items-center justify-center">
        {!hideButton && (
          <Button asChild variant="outline" className="absolute top-5 left-5 font-semibold">
            <Link to="/">
              <IconArrowLeft className="size-5 stroke-1.5" />
              <span>Back to Home</span>
            </Link>
          </Button>
        )}
        <Outlet />
      </div>
    </main>
  )
}
