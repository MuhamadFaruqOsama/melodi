import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { Login } from '@/features/auth/components/login'

export const Route = createFileRoute('/_auth/login')({
  component: Login,
  validateSearch: z.object({
    message: z
      .string()
      .optional(),
  }),
})
