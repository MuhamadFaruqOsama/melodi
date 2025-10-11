import { createFileRoute, redirect } from '@tanstack/react-router'
import { Layout } from '@/features/auth/layout'

export const Route = createFileRoute('/_auth')({
  beforeLoad: ({ context }) => {
    if (context.auth.isLoggedIn) {
      throw redirect({
        to: '/dashboard',
        replace: true,
      })
    }
  },
  component: Layout,
})
