import type { AuthMe } from '@wiyora/shared/types/auth'
import type { IAuthContext } from '@/types/auth'
import type { BaseResponse } from '@/types/response'
import LoadingScreen from '@wiyora/ui/components/loading-screen'
import safeContext from '@wiyora/ui/components/safe-context'
import { useCallback, useRef, useState } from 'react'
import { KEY_ACCESS_TOKEN } from '@/constants/app'
import useOnce from '@/hooks/use-once'
import axios from '@/libs/axios'

const [BaseAuthProvider, useAuth] = safeContext<IAuthContext>('Auth Provider component was not found in tree')

function AuthProvider({ children }: React.PropsWithChildren) {
  const hasTokenRef = useRef(() => localStorage.getItem(KEY_ACCESS_TOKEN) !== null)

  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState<AuthMe | undefined>()

  const login = useCallback((user: AuthMe, token?: string) => {
    if (token) {
      localStorage.setItem(KEY_ACCESS_TOKEN, token)
    }
    setUser(user)
  }, [])

  const internalLogout = useCallback(() => {
    localStorage.removeItem(KEY_ACCESS_TOKEN)
    setUser(undefined)
  }, [])

  const fetchUser = useCallback(async () => {
    try {
      const response = await axios.get<BaseResponse<AuthMe>>('/auth/me')
      setUser(response.data?.data)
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

  if (isLoading) {
    return <LoadingScreen message="Fetching user info..." />
  }

  return (
    <BaseAuthProvider value={{ isLoggedIn: !!user, user, login, logout }}>
      {children}
    </BaseAuthProvider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export { AuthProvider, useAuth }
