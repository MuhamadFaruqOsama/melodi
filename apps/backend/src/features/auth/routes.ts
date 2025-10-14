import { verifyResponse } from '@wiyora/shared/schema/auth'
import { baseResponse } from '@wiyora/shared/schema/response'
import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { z } from 'zod'
import validator from '@/middlewares/validator'
import { googleCallback, googleRedirect, verifyToken } from './controller'

const app = new Hono()

app.get('/google', googleRedirect)
app.get('/google/callback', googleCallback)

app.get(
  '/verify/:token',
  describeRoute({
    tags: ['Auth'],
    description: 'Verify user email with token get from social callback',
    responses: {
      200: {
        description: 'Successful response',
        content: {
          'application/json': { schema: resolver(baseResponse(verifyResponse)) },
        },
      },
    },
  }),
  validator('param', z.object({
    token: z.string().length(32, 'Invalid ID format'),
  })),
  async (c) => {
    const { token } = c.req.valid('param')
    return verifyToken(c, token)
  },
)

export default app
