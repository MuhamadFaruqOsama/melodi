import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex items-center justify-center h-full w-full min-h-screen">
      <h1 className="text-3xl font-bold">Hello Wiyora</h1>
    </div>
  )
}
