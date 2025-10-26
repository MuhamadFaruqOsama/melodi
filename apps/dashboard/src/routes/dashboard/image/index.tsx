import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/image/')({
  component: RouteComponent,
  staticData: {
    title: 'Image',
  },
})

function RouteComponent() {
  return <div>Hello "/dashboard/image/"!</div>
}
