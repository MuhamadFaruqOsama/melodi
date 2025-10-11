import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'
import * as React from 'react'
import { cn } from '@/lib/utils'

const typographyVariants = cva('text-balance', {
  variants: {
    variant: {
      h1: 'scroll-m-20 text-4xl font-bold tracking-tight',
      h2: 'scroll-m-20 text-3xl font-semibold tracking-tight',
      h3: 'scroll-m-20 text-2xl font-semibold tracking-tight',
      h4: 'scroll-m-20 text-xl font-semibold tracking-tight',
      h5: 'scroll-m-20 text-lg font-semibold tracking-tight',
      h6: 'scroll-m-20 text-base font-semibold tracking-tight',
      p: 'leading-6 [&:not(:first-child)]:mt-3',
    },
  },
  defaultVariants: {
    variant: 'p',
  },
})

type Element = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'div' | 'span'

export interface TypographyProps
  extends React.HTMLAttributes<HTMLElement>,
  VariantProps<typeof typographyVariants> {
  as?: Element
  isMuted?: boolean
}

function Typography({
  className,
  variant,
  as,
  isMuted,
  ...props
}: TypographyProps) {
  const Comp = as || (variant && ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(variant) ? variant : 'p')
  return (
    <Comp
      className={cn(
        typographyVariants({ variant }),
        isMuted ? 'text-muted-foreground' : 'text-foreground',
        className,
      )}
      {...props}
    />
  )
}

export { Typography, typographyVariants }
