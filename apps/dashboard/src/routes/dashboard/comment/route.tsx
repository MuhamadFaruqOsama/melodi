import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/comment')({
  component: () => <Outlet />,
  staticData: {
    title: 'Comment',
  },
})
