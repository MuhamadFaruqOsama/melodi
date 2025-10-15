import type { AuthVerify } from '@wiyora/shared/types/auth'
import type { BaseResponse } from '@/types/response'
import { useQuery } from '@tanstack/react-query'
import { useNavigate, useRouter } from '@tanstack/react-router'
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
  const router = useRouter()
  const auth = useAuth()

  const verifyAccount = useCallback(async () => {
    try {
      const res = await axios.get<BaseResponse<AuthVerify>>(`/auth/verify/${token}`)
      const { data, message } = res.data
      if (!data) {
        throw new Error('Invalid user verify')
      }

      auth.login(data.user, data.access_token)
      await router.invalidate()
      toast.success(message)

      await navigate({
        to: '/dashboard',
        replace: true,
      })
    }
    catch {
      toast.error('Failed to verify your account, please try again later.')
      await navigate({
        to: '/login',
        search: {
          token: undefined,
        },
        replace: true,
      })
    }
  }, [auth, navigate, router, token])

  useQuery({
    queryKey: ['verification'],
    queryFn: verifyAccount,
    enabled: !!token,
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
