import type { AuthMe } from '@wiyora/shared/types/auth'
import type { AxiosError } from 'axios'
import type { IAuthContext } from '@/types/auth'
import type { BaseResponse } from '@/types/response'
import { useMutation, useQuery } from '@tanstack/react-query'
import LoadingScreen from '@wiyora/ui/components/loading-screen'
import safeContext from '@wiyora/ui/components/safe-context'
import { useCallback, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { KEY_ACCESS_TOKEN } from '@/constants/app'
import axios from '@/libs/axios'

const [BaseAuthProvider, useAuth] = safeContext<IAuthContext>('Auth Provider component was not found in tree')

function AuthProvider({ children }: React.PropsWithChildren) {
  const isActiveUser = localStorage.getItem(KEY_ACCESS_TOKEN) !== undefined
  const [user, setUser] = useState<AuthMe>()
  const [isLoggedIn, setIsLoggedIn] = useState(isActiveUser)

  const login = useCallback((user: AuthMe, token?: string) => {
    if (token) {
      localStorage.setItem(KEY_ACCESS_TOKEN, token)
    }

    setUser(user)
    setIsLoggedIn(true)
  }, [])

  const internalLogout = useCallback(() => {
    localStorage.removeItem(KEY_ACCESS_TOKEN)
    setUser(undefined)
    setIsLoggedIn(false)
  }, [])

  const { isLoading } = useQuery({
    queryKey: ['me'],
    queryFn: async () => {
      return axios.get<BaseResponse<AuthMe>>('/auth/me')
        .then((res) => {
          login(res.data.data)
        })
        .catch(async (err: AxiosError<BaseResponse>) => {
          toast.warning(err.response?.data.message ?? 'Failed to fetch user info, please login again.')
          internalLogout()
        })
    },
    enabled: isActiveUser,
  })

  const { mutateAsync } = useMutation({
    mutationKey: ['logout'],
    mutationFn: async () => {
      await axios.post('/auth/logout')
    },
  })

  const logout = useCallback(async () => {
    await mutateAsync().then(() => {
      toast.success('Logged out successfully')
    }).finally(() => {
      internalLogout()
    })
  }, [mutateAsync, internalLogout])

  const value = useMemo(() => {
    return {
      user,
      isLoggedIn,
      login,
      logout,
    }
  }, [user, isLoggedIn, login, logout])

  if (isLoading) {
    return <LoadingScreen message="Fetching user info..." />
  }

  return <BaseAuthProvider value={value}>{children}</BaseAuthProvider>
}

// eslint-disable-next-line react-refresh/only-export-components
export { AuthProvider, useAuth }
