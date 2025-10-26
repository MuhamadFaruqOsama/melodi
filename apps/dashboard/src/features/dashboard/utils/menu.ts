import type { Permission } from '@wiyora/shared/constants/auth'
import type { Menu, MenuGroup, MenuItem, StateMenu, StateMenuGroup, StateMenuItem, StateMenuOnly } from '@/types/dashboard'

function checkAccess(userPerms: Set<Permission>, itemPerms?: Set<Permission>): boolean {
  if (!itemPerms || itemPerms.size === 0) {
    return true
  }

  const hasReverse = userPerms.size < itemPerms.size
  const [smaller, larger] = hasReverse ? [userPerms, itemPerms] : [itemPerms, userPerms]

  for (const p of smaller) {
    if (larger.has(p)) {
      return true
    }
  }

  return false
}

function getAllLinks(groups: MenuGroup[]): string[] {
  return groups.flatMap(group =>
    group.menus.flatMap((menu) => {
      if ('items' in menu && menu.items) {
        return menu.items.map(item => item.link)
      }
      return [menu.link]
    }),
  )
}

function findBestActiveLink(allLinks: string[], path: string): string | null {
  let bestMatch: string | null = null

  for (const link of allLinks) {
    const isEqual = path === link
    const isMatch = path.startsWith(link) && link.length < path.length && path[link.length] === '/'
    if ((isEqual || isMatch) && (!bestMatch || link.length > bestMatch.length)) {
      bestMatch = link
    }
  }

  return bestMatch
}

function getMenuItem(item: MenuItem, permsSet: Set<Permission>, bestActiveLink: string | null): StateMenuItem {
  const hasAccess = checkAccess(permsSet, item.permissions)
  const isActive = !!item.link && item.link === bestActiveLink
  return {
    ...item,
    hasAccess,
    isActive,
  }
}

function getMapMenu(menu: Menu, permsSet: Set<Permission>, bestActiveLink: string | null): StateMenu {
  if ('items' in menu && menu.items) {
    let hasAccess = false
    let isActive = false

    const items = menu.items.map((item) => {
      const subItem = getMenuItem(item, permsSet, bestActiveLink)

      if (subItem.hasAccess) {
        hasAccess = true
      }

      if (subItem.isActive) {
        isActive = true
      }

      return subItem
    })

    return {
      ...menu,
      items,
      hasAccess,
      isActive,
    }
  }

  const hasAccess = checkAccess(permsSet, menu.permissions)
  const isActive = !!menu.link && menu.link === bestActiveLink
  return {
    ...menu,
    hasAccess,
    isActive,
  } as StateMenuOnly
}

export function getMenu(groups: MenuGroup[], path: string, permissions: Permission[]): StateMenuGroup[] {
  const allLinks = getAllLinks(groups)
  const bestActiveLink = findBestActiveLink(allLinks, path)
  const permsSet = new Set<Permission>(permissions)

  return groups.map((group) => {
    let hasAccess = false

    const menus = group.menus.map((menu) => {
      const item = getMapMenu(menu, permsSet, bestActiveLink)
      if (item.hasAccess) {
        hasAccess = true
      }

      return item
    })

    return {
      ...group,
      menus,
      hasAccess,
    }
  })
}
