import { cn } from '@/lib/utils'
import { Spinner } from './base/spinner'

interface LoadingScreenProps {
  type?: 'overlay' | 'background' | 'blur'
  message?: string
}

function LoadingScreen({ type = 'background', message }: LoadingScreenProps) {
  return (
    <div
      className={cn('fixed inset-0 z-90 flex h-full min-h-screen w-full flex-col items-center justify-center gap-1', {
        'bg-black/70 supports-[backdrop-filter]:backdrop-blur-sm': type === 'blur',
        'bg-black/60': type === 'overlay',
        'bg-background': type === 'background',
      })}
    >
      <Spinner className="size-10 stroke-primary" />
      {message && <p className="text-foreground font-semibold mt-2 text-center">{message}</p>}
    </div>
  )
}

export default LoadingScreen
