import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/image/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/dashboard/image/"!</div>
}
