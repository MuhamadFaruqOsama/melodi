import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from '@wiyora/ui/components/base/button'
import { useAuth } from '@/provider/auth'

export const Route = createFileRoute('/')({
  component: RouteComponent,
  staticData: {
    title: 'Home',
  },
})

function RouteComponent() {
  const { isLoggedIn, user } = useAuth()

  return (
    <div className="flex items-center justify-center h-full w-full min-h-screen flex-col gap-2">
      <h1 className="text-3xl font-bold">
        {isLoggedIn ? `Welcome, ${user?.name}!` : 'Welcome to the Dashboard App'}
      </h1>
      <Button asChild>
        <Link to={isLoggedIn ? '/dashboard' : '/login'}>
          {isLoggedIn ? 'Go to Dashboard' : 'Login'}
        </Link>
      </Button>
    </div>
  )
}
