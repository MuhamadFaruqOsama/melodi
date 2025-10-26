import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/configuration/menu')({
  component: RouteComponent,
  staticData: {
    title: 'Menu Configuration',
  },
})

function RouteComponent() {
  return <div>Hello "/dashboard/configuration/menu"!</div>
}
