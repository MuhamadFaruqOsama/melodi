import type { ButtonProps } from './button'
import { cn } from '@/lib/utils'
import { Button } from './button'
import { Spinner } from './spinner'

interface ButtonLoadingProps extends Omit<ButtonProps, 'asChild'> {
  isLoading?: boolean
}

function ButtonLoading({ isLoading, disabled, children, className, size, variant = 'default', ...props }: ButtonLoadingProps) {
  return (
    <Button
      disabled={isLoading || disabled}
      size={size}
      variant={variant}
      className={cn(className, {
        'disabled:opacity-80 disabled:cursor-not-allowed': isLoading,
      })}
      {...props}
    >
      {isLoading && (
        <div
          className={cn('absolute inset-0 flex items-center justify-center gap-2 bg-border', {
            'bg-destructive text-background': variant === 'destructive',
            'bg-secondary text-background': variant === 'secondary',
            'bg-primary text-background': variant === 'default',
          })}
        >
          <Spinner className={cn('size-5', {
            'size-6': size === 'lg',
          })}
          />
        </div>
      )}
      {children}
    </Button>
  )
}

export { ButtonLoading }
