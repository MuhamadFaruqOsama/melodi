import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { Login } from '@/features/auth/components/login'

const schema = z.object({
  token: z
    .string()
    .length(32)
    .optional(),
})

export const Route = createFileRoute('/_auth/login')({
  component: Login,
  validateSearch: (search) => {
    const result = schema.safeParse(search)
    if (!result.success) {
      return {
        token: undefined,
      }
    }

    return result.data
  },
  staticData: {
    title: 'Login',
  },
})
