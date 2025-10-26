import type { StateMenuHasChild, StateMenuOnly } from '@/types/dashboard'
import { IconChevronDown } from '@tabler/icons-react'
import { Link, useRouterState } from '@tanstack/react-router'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@wiyora/ui/components/base/collapsible'
import { cn } from '@wiyora/ui/lib/utils'
import { memo, useMemo } from 'react'
import { MENU } from '@/constants/dashboard'
import { getMenu } from '@/features/dashboard/utils/menu'
import useSyncState from '@/hooks/use-sync-state'
import { useAuth } from '@/provider/auth'

const menuStyles = {
  base: 'w-full text-left p-2 rounded-md transition-colors border border-transparent hover:bg-accent hover:text-accent-foreground focus:outline-none',
  active: 'bg-accent text-accent-foreground border-primary/10',
}

type MenuItemProps = Pick<StateMenuOnly, 'label' | 'icon'>

export const MenuItem = memo(({ label, icon: Icon }: MenuItemProps) => {
  return (
    <div className="flex items-center">
      <span className="flex items-center justify-center size-8 rounded-md bg-accent border border-primary/20 text-primary">
        <Icon size={18} />
      </span>
      <span className="ml-3">{label}</span>
    </div>
  )
})

export const MenuOnly = memo(({ link, isActive, hasAccess, ...menuItem }: StateMenuOnly) => {
  return (
    <Link
      to={link}
      className={cn(menuStyles.base, isActive && menuStyles.active)}
    >
      <MenuItem {...menuItem} />
    </Link>
  )
})

export const MenuHasChild = memo(({ isActive, items, ...menuItem }: StateMenuHasChild) => {
  const [isOpen, setIsOpen] = useSyncState(isActive)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger className={cn(menuStyles.base, 'flex items-center justify-between pr-4')}>
        <MenuItem {...menuItem} />
        <IconChevronDown
          className={cn(
            'transition-transform duration-200',
            isOpen ? '-rotate-180' : '',
          )}
          strokeWidth={1.5}
          size={16}
        />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <ul className="flex flex-col ml-6">
          {items.map((child) => {
            if (!child.hasAccess) {
              return null
            }

            return (
              <li key={child.label}>
                <Link
                  to={child.link}
                  className={cn(menuStyles.base, child.isActive && 'bg-accent text-accent-foreground', 'block text-sm border-l border-l-border rounded-l-none pl-4')}
                >
                  {child.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  )
})

export const Menu = memo(() => {
  const { user } = useAuth()
  const { location } = useRouterState()

  const listMenu = useMemo(() => {
    return getMenu(MENU, location.pathname, user?.permissions ?? [])
  }, [user, location])

  return listMenu.map((group) => {
    if (!group.hasAccess) {
      return null
    }

    return (
      <div key={group.label} className="mb-4 space-y-2">
        {group.label && (
          <div className="text-sm text-muted-foreground ml-2 mb-1">{group.label}</div>
        )}
        <div className="flex flex-col gap-1">
          {group.menus.map((menu) => {
            if (!menu.hasAccess) {
              return null
            }

            if (menu.items) {
              return <MenuHasChild key={menu.label} {...menu} />
            }

            return <MenuOnly key={menu.label} {...menu} />
          })}
        </div>
      </div>
    )
  })
})
