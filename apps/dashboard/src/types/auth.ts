import type { Permission } from '@wiyora/shared/constants/auth'
import type { AuthMe } from '@wiyora/shared/types/auth'
import type { MenuData } from './dashboard'

export interface IAuthContext {
  user?: AuthMe
  isLoggedIn: boolean
  login: (user: AuthMe, token?: string) => void
  logout: () => Promise<void>
  hasPermission: (permissions?: Set<Permission>) => boolean
  menuPermission: (data: MenuData) => boolean
}
