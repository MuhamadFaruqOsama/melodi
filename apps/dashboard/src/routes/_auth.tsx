import { createFileRoute, redirect } from '@tanstack/react-router'
import { toast } from 'sonner'
import { Layout } from '@/features/auth/layout'

export const Route = createFileRoute('/_auth')({
  beforeLoad: ({ context }) => {
    if (context.auth.isLoggedIn) {
      toast.info('You are already logged in, redirecting to dashboard...')
      throw redirect({
        to: '/dashboard',
        replace: true,
      })
    }
  },
  component: Layout,
  staticData: {
    title: 'Auth',
  },
})
