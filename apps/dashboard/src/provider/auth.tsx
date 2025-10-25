import type { Permission } from '@wiyora/shared/constants/auth'
import type { AuthMe } from '@wiyora/shared/types/auth'
import type { IAuthContext } from '@/types/auth'
import type { MenuData } from '@/types/dashboard'
import type { BaseResponse } from '@/types/response'
import LoadingScreen from '@wiyora/ui/components/loading-screen'
import safeContext from '@wiyora/ui/components/safe-context'
import { useCallback, useRef, useState } from 'react'
import { KEY_ACCESS_TOKEN } from '@/constants/app'
import useOnce from '@/hooks/use-once'
import axios from '@/libs/axios'
import { getPermission } from '@/utils/auth'
import { hasOverlap } from '@/utils/comparison'

const [BaseAuthProvider, useAuth] = safeContext<IAuthContext>('Auth Provider component was not found in tree')

interface AuthState {
  user: AuthMe
  permissions: Set<Permission>
}

function AuthProvider({ children }: React.PropsWithChildren) {
  const hasTokenRef = useRef(() => localStorage.getItem(KEY_ACCESS_TOKEN) !== null)

  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState<AuthState | undefined>()

  const login = useCallback((user: AuthMe, token?: string) => {
    if (token) {
      localStorage.setItem(KEY_ACCESS_TOKEN, token)
    }
    setUser({
      user,
      permissions: new Set(user.permissions),
    })
  }, [])

  const internalLogout = useCallback(() => {
    localStorage.removeItem(KEY_ACCESS_TOKEN)
    setUser(undefined)
  }, [])

  const fetchUser = useCallback(async () => {
    try {
      const response = await axios.get<BaseResponse<AuthMe>>('/auth/me')
      const data = response.data.data
      setUser({
        user: data,
        permissions: new Set(data.permissions),
      })
    }
    catch {
      internalLogout()
    }
    finally {
      setIsLoading(false)
    }
  }, [internalLogout])

  useOnce(() => {
    if (!hasTokenRef.current()) {
      setIsLoading(false)
      return
    }

    // eslint-disable-next-line ts/no-floating-promises
    fetchUser()
  })

  const logout = useCallback(async () => {
    try {
      await axios.post('/auth/logout')
    }
    finally {
      internalLogout()
    }
  }, [internalLogout])

  const hasPermission = useCallback((permissions?: Set<Permission>): boolean => {
    if (!permissions || permissions.size === 0) {
      return true
    }

    if (!user) {
      return false
    }

    return hasOverlap(user.permissions, permissions)
  }, [user])

  const menuPermission = useCallback((data: MenuData): boolean => {
    if (!user) {
      return false
    }

    const { permissions, hasEmpty } = getPermission(data)
    if (hasEmpty) {
      return true
    }

    return hasOverlap(user.permissions, permissions)
  }, [user])

  if (isLoading) {
    return <LoadingScreen message="Fetching user info..." />
  }

  return (
    <BaseAuthProvider value={{ isLoggedIn: !!user?.user, user: user?.user, login, logout, hasPermission, menuPermission }}>
      {children}
    </BaseAuthProvider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export { AuthProvider, useAuth }
