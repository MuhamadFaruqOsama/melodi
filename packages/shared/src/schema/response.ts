import { z } from 'zod'

export function baseResponse(schema: any) {
  return z.object({
    message: z.string().meta({
      example: 'This is a response message',
    }),
    data: z.union([schema, z.null()]),
  })
}
