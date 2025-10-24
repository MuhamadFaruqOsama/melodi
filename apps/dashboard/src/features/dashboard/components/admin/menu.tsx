import type { MenuHasChild as IMenuHasChild, MenuItem as IMenuItem } from '@/types/dashboard'
import { IconChevronDown } from '@tabler/icons-react'
import { Link } from '@tanstack/react-router'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@wiyora/ui/components/base/collapsible'
import { cn } from '@wiyora/ui/lib/utils'
import { useState } from 'react'
import { MENU } from '@/constants/dashboard'
import { useAuth } from '@/provider/auth'

const menuStyles = 'w-full text-left p-2 rounded-md transition-colors hover:bg-accent hover:text-accent-foreground focus:outline-none'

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

type MenuOnlyProps = MenuItemProps & Pick<IMenuItem, 'link'>

export function MenuOnly({ link, ...menuItem }: MenuOnlyProps) {
  return (
    <Link
      to={link}
      className={menuStyles}
    >
      <MenuItem {...menuItem} />
    </Link>
  )
}

interface MenuHasChildProps extends IMenuHasChild {
  initiallyOpened?: boolean
}

export function MenuHasChild({ initiallyOpened, items, ...menuItem }: MenuHasChildProps) {
  const { hasPermission } = useAuth()
  const [isOpen, setIsOpen] = useState(initiallyOpened || false)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger className={cn(menuStyles, 'flex items-center justify-between pr-4')}>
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
            if (!hasPermission(child?.permissions)) {
              return null
            }

            return (
              <li key={child.label}>
                <Link
                  to={child.link}
                  className={cn(menuStyles, 'block text-sm border-l rounded-l-none pl-4')}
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
            if (!menuPermission(menu)) {
              return null
            }

            if (menu.items) {
              return <MenuHasChild key={menu.label} {...menu} />
            }

            return <MenuOnly key={menu.label} {...menu} link={menu.link} />
          })}
        </div>
      </div>
    )
  })
}
