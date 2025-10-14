import { z } from 'zod'

export const meResponse = z.object({
  id: z.number().meta({
    example: 1,
  }),
  name: z.string().meta({
    example: 'Rizal Arfiyan',
  }),
  email: z.string().meta({
    example: 'rizal.arfiyan.23@gmail.com',
  }),
  avatar: z.string().nullable().meta({
    example: null,
  }),
})

export const verifyResponse = z.object({
  access_token: z.string().length(32),
  user: meResponse,
})
