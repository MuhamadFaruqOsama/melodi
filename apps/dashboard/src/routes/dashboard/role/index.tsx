import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/role/')({
  component: RouteComponent,
  staticData: {
    title: 'Role',
  },
})

function RouteComponent() {
  return <div>Hello "/dashboard/role/"!</div>
}
