import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/category/')({
  component: RouteComponent,
  staticData: {
    title: 'Category',
  },
})

function RouteComponent() {
  return <div>Hello "/dashboard/category/"!</div>
}
