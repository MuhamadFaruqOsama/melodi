import { Logo } from '@wiyora/ui/components/logo'
import { Typography } from '@wiyora/ui/components/typography'
import illustration from '../illustration/auth.svg'

export function Information() {
  return (
    <div className="relative hidden h-screen flex-1 items-center justify-center bg-slate-900 lg:flex">
      <div className="z-10 w-full max-w-2xl space-y-16 p-8">
        <Logo className="text-slate-200 mx-auto" />
        <div className="aspect-video h-full w-full">
          <img
            className="mx-auto h-full w-auto"
            src={illustration}
            alt="Illustration login"
          />
        </div>
        <div className="text-center">
          <Typography variant="h2" className="text-white">
            Empowering innovations in technology.
          </Typography>
          <Typography className="mt-1 text-slate-400">
            We deliver innovative solutions for academics, researchers, and professionals, fostering learning, collaboration, and discovery.
          </Typography>
        </div>
      </div>
      <div className="absolute inset-0 my-auto h-[500px] bg-login" />
    </div>
  )
}
