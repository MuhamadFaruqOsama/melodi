import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { toast } from 'sonner'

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
  component: () => <Outlet />,
})
