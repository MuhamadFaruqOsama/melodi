import type { Permission } from '@wiyora/shared/constants/auth'
import type { MenuGroup } from '@/types/dashboard'
import {
  IconArticleFilled,
  IconLayoutDashboardFilled,
  IconLayoutFilled,
  IconMessageFilled,
  IconPhotoFilled,
  IconSettingsFilled,
  IconShieldLock,
  IconTagsFilled,
  IconUserFilled,
} from '@tabler/icons-react'
import { PERMISSION } from '@wiyora/shared/constants/auth'

const perms = (...perms: Permission[]) => new Set(perms)

export const MENU: MenuGroup[] = [
  {
    label: 'App',
    menus: [
      {
        label: 'Dashboard',
        icon: IconLayoutDashboardFilled,
        link: '/dashboard',
      },
    ],
  },
  {
    label: 'Content',
    menus: [
      {
        label: 'Content',
        icon: IconArticleFilled,
        items: [
          {
            label: 'Content',
            link: '/dashboard/content',
          },
          {
            label: 'Site Pages',
            link: '/dashboard/content/page',
          },
          {
            label: 'Achievements',
            link: '/dashboard/content/achievement',
          },
          {
            label: 'Extracurricular',
            link: '/dashboard/content/extracurricular',
          },
          {
            label: 'News',
            link: '/dashboard/content/news',
          },
        ],
      },
      {
        label: 'Category',
        icon: IconTagsFilled,
        link: '/dashboard/category',
      },
      {
        label: 'Image',
        icon: IconPhotoFilled,
        link: '/dashboard/image',
      },
      {
        label: 'Comments',
        icon: IconMessageFilled,
        link: '/dashboard/comment',
      },
    ],
  },
  {
    label: 'Admin',
    menus: [
      {
        label: 'Users',
        icon: IconUserFilled,
        link: '/dashboard/user',
        permissions: perms(PERMISSION.SUPER_ADMIN),
      },
      {
        label: 'Roles',
        icon: IconShieldLock,
        link: '/dashboard/role',
        permissions: perms(PERMISSION.SUPER_ADMIN),
      },
      {
        label: 'Homepage',
        icon: IconLayoutFilled,
        link: '/dashboard/homepage',
        permissions: perms(PERMISSION.SUPER_ADMIN),
      },
      {
        label: 'Configuration',
        icon: IconSettingsFilled,
        items: [
          {
            label: 'General',
            link: '/dashboard/configuration',
            permissions: perms(PERMISSION.SUPER_ADMIN),
          },
          {
            label: 'Menu',
            link: '/dashboard/configuration/menu',
            permissions: perms(PERMISSION.SUPER_ADMIN),
          },
        ],
      },
    ],
  },
]
