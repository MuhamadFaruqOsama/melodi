import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/configuration/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/dashboard/configuration/"!</div>
}
