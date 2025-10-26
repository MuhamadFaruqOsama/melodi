import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/role')({
  component: () => <Outlet />,
  staticData: {
    title: 'Role',
  },
})
