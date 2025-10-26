import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/page')({
  component: () => <Outlet />,
  staticData: {
    title: 'Page',
  },
})
