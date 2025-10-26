import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/blog')({
  component: () => <Outlet />,
  staticData: {
    title: 'Blog',
  },
})
