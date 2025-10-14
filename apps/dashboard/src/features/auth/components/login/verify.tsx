import type { AxiosError } from 'axios'
import type { IAuthVerify } from '@/types/auth'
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
import { toast } from 'sonner'
import axios from '@/libs/axios'
import { useAuth } from '@/provider/auth'

interface LoginVerifyProps {
  token: string
}

export function LoginVerify({ token }: LoginVerifyProps) {
  const navigate = useNavigate()
  const auth = useAuth()

  useQuery({
    queryKey: ['verification'],
    queryFn: async () => {
      return axios.get<BaseResponse<IAuthVerify>>(`/auth/verify/${token}`)
        .then(async (res) => {
          const { data, message } = res.data
          auth.login(data.user, data.access_token)
          toast.success(message)
          await navigate({
            to: '/dashboard',
            replace: true,
          })
        })
        .catch(async (err: AxiosError<BaseResponse<IAuthVerify>>) => {
          toast.warning(err.response?.data.message)
          await navigate({
            to: '/login',
            search: {
              token: undefined,
            },
            replace: true,
          })
        })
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
