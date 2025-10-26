import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/user/')({
  component: RouteComponent,
  staticData: {
    title: 'User',
  },
})

function RouteComponent() {
  return <div>Hello "/dashboard/user/"!</div>
}
