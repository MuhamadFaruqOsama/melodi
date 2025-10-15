import type { AuthMe } from '@wiyora/shared/types/auth'
import type { Context, MiddlewareHandler, Next } from 'hono'
import { createMiddleware } from 'hono/factory'
import { verify } from 'hono/jwt'
import status from 'http-status'
import { getByIdCache } from '@/features/auth/repository'
import config from '@/libs/config'
import { ApiError } from '@/libs/error'

interface AuthMiddleware {
  Variables: {
    user: AuthMe
  }
}

function auth(): MiddlewareHandler<AuthMiddleware> {
  const { AUTH_JWT_SECRET } = config()

  return createMiddleware<AuthMiddleware>(async (ctx: Context, next: Next) => {
    const authorizationHeader = ctx.req.raw.headers.get('Authorization')

    if (!authorizationHeader) {
      throw new ApiError(status.UNAUTHORIZED, 'Authorization header is missing')
    }

    const [scheme, token] = authorizationHeader.split(/\s+/)

    if (scheme !== 'Bearer' || !token) {
      throw new ApiError(status.UNAUTHORIZED, 'Invalid Authorization header format')
    }

    try {
      const payload = await verify(token, AUTH_JWT_SECRET)

      if (!payload || typeof payload.sub !== 'number') {
        throw new Error('Invalid token payload')
      }

      const userId = payload.sub
      const user = await getByIdCache(userId)
      ctx.set('user', user)

      await next()
    }
    catch {
      throw new ApiError(status.UNAUTHORIZED, 'Token verification failed')
    }
  })
}

export default auth
