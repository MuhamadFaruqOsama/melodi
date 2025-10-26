import { createFileRoute } from '@tanstack/react-router'
import { useAuth } from '@/provider/auth'

export const Route = createFileRoute('/dashboard/')({
  component: RouteComponent,
  staticData: {
    title: 'Dashboard',
  },
})

function RouteComponent() {
  const { user } = useAuth()

  return (
    <div>
      <h1 className="text-3xl font-bold">Dashboard Page</h1>
      <div>
        <pre><code>{JSON.stringify(user, null, 2)}</code></pre>
      </div>
    </div>
  )
}
