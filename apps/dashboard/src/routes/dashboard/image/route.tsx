import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/image')({
  component: () => <Outlet />,
  staticData: {
    title: 'Image',
  },
})
