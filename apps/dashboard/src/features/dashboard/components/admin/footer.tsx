import { APP_NAME } from '@/constants/app'

export function Footer() {
  return (
    <footer
      className="z-10 w-full bg-background/95 shadow backdrop-blur border-t supports-[backdrop-filter]:bg-background/60"
    >
      <div className="mx-4 h-12 md:mx-8 flex items-center justify-center">
        <p className="text-center text-muted-foreground text-sm">
          Copyright &#169;
          {' '}
          {new Date().getFullYear()}
          {' '}
          -
          {' '}
          {APP_NAME}
        </p>
      </div>
    </footer>
  )
}
