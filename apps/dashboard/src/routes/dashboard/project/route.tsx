import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/project')({
  component: () => <Outlet />,
  staticData: {
    title: 'Project',
  },
})
