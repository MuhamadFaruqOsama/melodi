import { createFileRoute, useRouter } from '@tanstack/react-router'
import { Button } from '@wiyora/ui/components/base/button'
import { toast } from 'sonner'
import { useAuth } from '@/provider/auth'

export const Route = createFileRoute('/dashboard/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { logout, user } = useAuth()
  const router = useRouter()

  const onLogout = async () => {
    await logout().finally(async () => {
      await router.invalidate()
      toast.success('Logged out successfully!')
      await router.navigate({ to: '/login' })
    })
  }

  return (
    <div className="flex items-center justify-center flex-col gap-2 h-full w-full min-h-screen">
      <h1 className="text-3xl font-bold">Dashboard Page</h1>
      <div className="flex gap-3">
        <Button onClick={onLogout}>
          Logout
        </Button>
      </div>
      <div>
        <pre><code>{JSON.stringify(user, null, 2)}</code></pre>
      </div>
    </div>
  )
}
