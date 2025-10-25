import { IconAlertCircleFilled } from '@tabler/icons-react'
import { useRouter } from '@tanstack/react-router'
import { useCallback } from 'react'
import { toast } from 'sonner'
import { useAuth } from '@/provider/auth'
import useConfirmation from '@/stores/confirmation'

export function useLogout() {
  const { logout: baseLogout } = useAuth()
  const show = useConfirmation(state => state.show)
  const router = useRouter()

  const logout = useCallback(async () => {
    show({
      icon: IconAlertCircleFilled,
      title: 'Are you sure?',
      description: 'You will be signed out from your account.',
      onAction: async ({ loading, close }) => {
        loading()
        await baseLogout().finally(async () => {
          await router.invalidate()
          toast.success('Logged out successfully!')
          await router.navigate({ to: '/login' })
          close()
        })
      },
    })
  }, [show, baseLogout, router])

  return logout
}
