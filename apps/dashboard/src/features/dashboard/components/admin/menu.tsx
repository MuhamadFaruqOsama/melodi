import type { MenuHasChild as IMenuHasChild, MenuItem as IMenuItem } from '@/types/dashboard'
import { IconChevronDown } from '@tabler/icons-react'
import { Link, useRouterState } from '@tanstack/react-router'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@wiyora/ui/components/base/collapsible'
import { cn } from '@wiyora/ui/lib/utils'
import { useState } from 'react'
import { MENU } from '@/constants/dashboard'
import { useAuth } from '@/provider/auth'
import { getActive, getActiveData } from '@/utils/auth'

const menuStyles = {
  base: 'w-full text-left p-2 rounded-md transition-colors border border-transparent hover:bg-accent hover:text-accent-foreground focus:outline-none',
  active: 'bg-accent text-accent-foreground border-primary/10',
}

interface MenuItemProps {
  label: string
  icon: React.FC<any>
}

export function MenuItem({ label, icon: Icon }: MenuItemProps) {
  return (
    <div className="flex items-center">
      <span className="flex items-center justify-center size-8 rounded-md bg-accent border border-primary/20 text-primary">
        <Icon size={18} />
      </span>
      <span className="ml-3">{label}</span>
    </div>
  )
}

type MenuOnlyProps = MenuItemProps & Pick<IMenuItem, 'link'> & {
  isActive?: boolean
}

export function MenuOnly({ link, isActive = false, ...menuItem }: MenuOnlyProps) {
  return (
    <Link
      to={link}
      className={cn(menuStyles.base, isActive && menuStyles.active)}
    >
      <MenuItem {...menuItem} />
    </Link>
  )
}

interface MenuHasChildProps extends IMenuHasChild {
  initiallyOpened?: boolean
}

export function MenuHasChild({ initiallyOpened, items, ...menuItem }: MenuHasChildProps) {
  const router = useRouterState()
  const { hasPermission } = useAuth()
  const [isOpen, setIsOpen] = useState(initiallyOpened || false)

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
            const isActive = getActive(child.link, router.location.pathname)

            if (!hasPermission(child?.permissions)) {
              return null
            }

            return (
              <li key={child.label}>
                <Link
                  to={child.link}
                  className={cn(menuStyles.base, isActive && 'bg-accent text-accent-foreground', 'block text-sm border-l border-l-border rounded-l-none pl-4')}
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
}

export function Menu() {
  const router = useRouterState()
  const { menuPermission } = useAuth()

  return MENU.map((group) => {
    if (!menuPermission(group.menus)) {
      return null
    }

    return (
      <div key={group.label} className="mb-4 space-y-2">
        {group.label && (
          <div className="text-sm text-muted-foreground ml-2 mb-1">{group.label}</div>
        )}
        <div className="flex flex-col">
          {group.menus.map((menu) => {
            const isActive = getActiveData(menu, router.location.pathname)
            if (!menuPermission(menu)) {
              return null
            }

            if (menu.items) {
              return <MenuHasChild key={menu.label} initiallyOpened={isActive} {...menu} />
            }

            return <MenuOnly key={menu.label} isActive={isActive} {...menu} link={menu.link} />
          })}
        </div>
      </div>
    )
  })
}
