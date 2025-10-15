import type { AuthVerify } from '@wiyora/shared/types/auth'
import type { BaseResponse } from '@/types/response'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@wiyora/ui/components/base/empty'
import { Spinner } from '@wiyora/ui/components/base/spinner'
import { useCallback } from 'react'
import { toast } from 'sonner'
import axios from '@/libs/axios'
import { useAuth } from '@/provider/auth'

interface LoginVerifyProps {
  token: string
}

export function LoginVerify({ token }: LoginVerifyProps) {
  const navigate = useNavigate()
  const auth = useAuth()

  const onError = useCallback(async (message?: string) => {
    toast.error(message || 'Failed to verify your account, please try again later.')
    await navigate({
      to: '/login',
      search: {
        token: undefined,
      },
      replace: true,
    })
  }, [navigate])

  useQuery({
    queryKey: ['verification'],
    queryFn: async () => {
      return axios.get<BaseResponse<AuthVerify>>(`/auth/verify/${token}`)
        .then(async (res) => {
          const { data, message } = res.data
          if (!data) {
            return onError()
          }

          auth.login(data.user, data.access_token)
          toast.success(message)
          await navigate({
            to: '/dashboard',
            replace: true,
          })

          return null
        })
        .catch(onError)
    },
  })

  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Spinner />
        </EmptyMedia>
        <EmptyTitle>Loading...</EmptyTitle>
        <EmptyDescription>Please wait while we verify your account.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}
