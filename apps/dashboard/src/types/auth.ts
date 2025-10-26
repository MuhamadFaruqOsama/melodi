import type { AuthMe } from '@wiyora/shared/types/auth'

export interface IAuthContext {
  user?: AuthMe
  isLoggedIn: boolean
  login: (user: AuthMe, token?: string) => void
  logout: () => Promise<void>
}
