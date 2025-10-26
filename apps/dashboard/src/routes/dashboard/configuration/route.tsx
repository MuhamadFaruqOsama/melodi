import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/configuration')({
  component: () => <Outlet />,
  staticData: {
    title: 'Configuration',
  },
})
