import { Hono } from 'hono'
import { z } from 'zod'
import validator from '@/middlewares/validator'
import { googleCallback, googleRedirect, verifyToken } from './controller'

const app = new Hono()

app.get('/google', googleRedirect)
app.get('/google/callback', googleCallback)
app.get('/verify/:token', validator('param', z.object({
  token: z.string().length(32, 'Invalid ID format'),
})), async (c) => {
  const { token } = c.req.valid('param')
  return verifyToken(c, token)
})

export default app
