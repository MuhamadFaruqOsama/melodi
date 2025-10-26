import { IconLayoutSidebarRight, IconLogout } from '@tabler/icons-react'
import { Link } from '@tanstack/react-router'
import { Button } from '@wiyora/ui/components/base/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@wiyora/ui/components/base/sheet'
import { Logo } from '@wiyora/ui/components/logo'
import { useMediaQuery } from '@wiyora/ui/hooks/use-media-query'
import { cn } from '@wiyora/ui/lib/utils'
import { APP_NAME } from '@/constants/app'
import { useLogout } from '../../hooks/use-logout'
import { Menu } from './menu'

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const logout = useLogout()

  return (
    <div className={cn('relative flex h-full flex-col gap-4 overflow-y-auto px-3 py-4 border-r dark:shadow-zinc-800', className)}>
      <Button
        variant="link"
        asChild
      >
        <Link
          to="/dashboard"
          className="flex items-center gap-2 hover:no-underline h-12 p-2 my-2 mx-auto hover:bg-accent"
        >
          <Logo className="w-full h-full" />
        </Link>
      </Button>
      <div className="flex-1">
        <Menu />
      </div>
      <Button variant="outline" size="lg" onClick={logout}>
        <IconLogout className="size-5" />
        Sign Out
      </Button>
    </div>
  )
}

export function SidebarDesktop() {
  const isMobile = useMediaQuery('(max-width: 1023px)')
  if (isMobile) {
    return null
  }

  return (
    <aside className="fixed top-0 left-0 z-10 h-screen w-72">
      <Sidebar />
    </aside>
  )
}

export function SidebarMobile() {
  const isMobile = useMediaQuery('(max-width: 1023px)')
  if (!isMobile) {
    return null
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon">
          <IconLayoutSidebarRight className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent className="h-full flex flex-col" side="left">
        <SheetHeader className="sr-only">
          <SheetTitle>{APP_NAME}</SheetTitle>
          <SheetDescription>
            Dashboard Menu
            {APP_NAME}
          </SheetDescription>
        </SheetHeader>
        <Sidebar />
      </SheetContent>
    </Sheet>
  )
}
