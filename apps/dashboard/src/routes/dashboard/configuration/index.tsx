import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/configuration/')({
  component: RouteComponent,
  staticData: {
    title: 'Configuration',
  },
})

function RouteComponent() {
  return <div>Hello "/dashboard/configuration/"!</div>
}
