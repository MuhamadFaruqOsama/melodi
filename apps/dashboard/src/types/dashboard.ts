import type { Icon } from '@tabler/icons-react'
import type { Permission } from '@wiyora/shared/constants/auth'

export interface MenuItem {
  label: string
  link: string
  permissions?: Set<Permission>
}

export interface MenuOnly extends MenuItem {
  icon: Icon
  items?: never
}

export interface MenuHasChild extends Pick<MenuOnly, 'label' | 'icon'> {
  items: MenuItem[]
}

export type Menu = MenuHasChild | MenuOnly

export interface MenuGroup {
  label: string
  menus: Menu[]
}

export type MenuData = Menu | Menu[] | MenuItem | MenuItem[]
