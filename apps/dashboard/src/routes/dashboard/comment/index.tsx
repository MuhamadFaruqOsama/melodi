import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/comment/')({
  component: RouteComponent,
  staticData: {
    title: 'Comment',
  },
})

function RouteComponent() {
  return <div>Hello "/dashboard/comment/"!</div>
}
