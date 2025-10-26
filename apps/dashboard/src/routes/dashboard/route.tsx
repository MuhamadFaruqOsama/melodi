import { IconLayoutDashboard } from '@tabler/icons-react'
import { createFileRoute, redirect } from '@tanstack/react-router'
import { toast } from 'sonner'
import { Layout } from '@/features/dashboard/layout'

export const Route = createFileRoute('/dashboard')({
  beforeLoad: ({ context, location }) => {
    if (!context.auth.isLoggedIn) {
      toast.warning('You need to login first to access the dashboard.')
      throw redirect({
        to: '/login',
        replace: true,
        state: {
          redirectTo: location.pathname,
        },
      })
    }
  },
  component: Layout,
  staticData: {
    title: 'Dashboard',
    icon: IconLayoutDashboard,
  },
})
