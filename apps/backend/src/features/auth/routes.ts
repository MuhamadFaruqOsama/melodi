import { meResponse, verifyResponse } from '@wiyora/shared/schema/auth'
import { baseResponse } from '@wiyora/shared/schema/response'
import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { z } from 'zod'
import auth from '@/middlewares/auth'
import validator from '@/middlewares/validator'
import { response } from '@/utils/response'
import { googleCallback, googleRedirect, logout, verifyToken } from './controller'

const app = new Hono()

app.get(
  '/google',
  describeRoute({
    tags: ['Auth'],
    description: 'Redirect to Google OAuth',
    responses: {
      302: {
        description: 'Redirect to Google OAuth',
      },
    },
  }),
  googleRedirect,
)
app.get(
  '/google/callback',
  describeRoute({
    tags: ['Auth'],
    description: 'Google OAuth callback',
    responses: {
      302: {
        description: 'Redirect to Frontend auth login url with token for verification',
      },
    },
  }),
  googleCallback,
)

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

app.get(
  '/me',
  describeRoute({
    tags: ['Auth'],
    description: 'Get current logged in user',
    security: [{ bearerAuth: [] }],
    responses: {
      200: {
        description: 'Successful response',
        content: {
          'application/json': { schema: resolver(baseResponse(meResponse)) },
        },
      },
    },
  }),
  auth(),
  async (c) => {
    const user = c.get('user')
    return response({
      c,
      message: 'User fetched successfully',
      data: user,
    })
  },
)

app.post(
  '/logout',
  describeRoute({
    tags: ['Auth'],
    description: 'Logout user by clearing the auth cookie',
    security: [{ bearerAuth: [] }],
    responses: {
      200: {
        description: 'Successful response',
        content: {
          'application/json': { schema: resolver(baseResponse(z.null())) },
        },
      },
    },
  }),
  auth(),
  async (c) => {
    const token = c.get('access_token')
    const jwt = c.get('jwt')
    return logout(c, token, jwt)
  },
)

export default app
