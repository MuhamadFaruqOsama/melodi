import type { Permission } from '@wiyora/shared/constants/auth'
import type { MenuData } from '@/types/dashboard'

export function getPermission(data: MenuData) {
  const permissions = new Set<Permission>()

  let hasEmpty = false
  function find(current: MenuData) {
    if (hasEmpty) {
      return
    }

    if (Array.isArray(current)) {
      current.forEach(item => find(item))
      return
    }

    if ('items' in current && Array.isArray(current.items)) {
      find(current.items)
      return
    }

    if ('permissions' in current && current.permissions instanceof Set) {
      current.permissions.forEach(permission => permissions.add(permission))
      return
    }

    hasEmpty = true
  }

  find(data)

  if (hasEmpty) {
    permissions.clear()
  }

  return { permissions, hasEmpty }
}

export function getActiveData(data: MenuData, currentPath: string): boolean {
  let isActive = false
  function find(current: MenuData) {
    if (isActive) {
      return
    }

    if (Array.isArray(current)) {
      current.forEach(item => find(item))
      return
    }

    if ('items' in current && Array.isArray(current.items)) {
      find(current.items)
      return
    }

    if ('link' in current && getActive(current.link, currentPath)) {
      isActive = true
    }
  }

  find(data)
  return isActive
}

export function getActive(path: string, currentPath: string): boolean {
  const isDashboard = path === '/dashboard' && path === currentPath
  return isDashboard || (path.startsWith(currentPath) && !isDashboard)
}
