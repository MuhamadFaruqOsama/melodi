import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/blog/')({
  component: RouteComponent,
  staticData: {
    title: 'Blog',
  },
})

function RouteComponent() {
  return <div>Hello "/dashboard/blog/"!</div>
}
