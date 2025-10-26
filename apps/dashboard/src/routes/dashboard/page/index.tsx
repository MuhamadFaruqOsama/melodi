import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/page/')({
  component: RouteComponent,
  staticData: {
    title: 'Page',
  },
})

function RouteComponent() {
  return <div>Hello "/dashboard/page/"!</div>
}
