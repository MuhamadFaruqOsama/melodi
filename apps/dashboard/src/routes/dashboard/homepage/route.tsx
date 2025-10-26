import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/homepage')({
  component: () => <Outlet />,
  staticData: {
    title: 'Homepage',
  },
})
