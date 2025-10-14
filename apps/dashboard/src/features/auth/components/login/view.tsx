import { Button } from '@wiyora/ui/components/base/button'
import { IconGoogle } from '@wiyora/ui/components/icon/google'
import { Logo } from '@wiyora/ui/components/logo'
import { Typography } from '@wiyora/ui/components/typography'
import { API_BASE_URL } from '@/constants/app'

export function LoginView() {
  return (
    <div className="w-full max-w-lg space-y-10 px-3 lg:px-6">
      <div className="space-y-5">
        <Logo className="lg:hidden" />
        <div>
          <Typography variant="h2">
            Login to your account
          </Typography>
          <Typography isMuted>
            Access your dashboard by logging in with your credentials.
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
