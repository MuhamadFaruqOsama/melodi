import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/homepage/')({
  component: RouteComponent,
  staticData: {
    title: 'Homepage',
  },
})

function RouteComponent() {
  return <div>Hello "/dashboard/homepage/"!</div>
}
