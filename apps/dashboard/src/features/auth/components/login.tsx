import { Button } from '@wiyora/ui/components/base/button'
import { IconGoogle } from '@wiyora/ui/components/icon/google'
import { Logo } from '@wiyora/ui/components/logo'
import { Typography } from '@wiyora/ui/components/typography'
import { useEffect } from 'react'
import { toast } from 'sonner'
import { API_BASE_URL } from '@/constants/app'
import { Route } from '@/routes/_auth/login'

export function Login() {
  const { message } = Route.useSearch()
  const navigate = Route.useNavigate()

  useEffect(() => {
    if (!message) {
      return
    }

    toast.error(atob(message), {
      duration: 8000,
      action: {
        label: 'Close',
        onClick: () => toast.dismiss(),
      },
    })
    void navigate({ search: {}, replace: true })
  }, [message, navigate])

  return (
    <div className="w-full max-w-lg space-y-10 px-3 lg:px-6">
      <div className="space-y-5">
        <Logo className="lg:hidden" />
        <div>
          <Typography variant="h2">
            Sign in to your account
          </Typography>
          <Typography isMuted>
            Access your dashboard by signing in with your credentials.
          </Typography>
        </div>
      </div>
      <Button asChild variant="outline" className="w-full p-6 font-semibold text-base">
        <a href={`${API_BASE_URL}/auth/google`}>
          <IconGoogle className="size-5 mr-1" />
          <span>Login with Google</span>
        </a>
      </Button>
    </div>
  )
}
