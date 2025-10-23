import type { AuthJwtPayload, AuthMe } from '@wiyora/shared/types/auth'
import type { Context, MiddlewareHandler, Next } from 'hono'
import { createMiddleware } from 'hono/factory'
import { verify } from 'hono/jwt'
import status from 'http-status'
import { getMeByIdCache, isTokenBlacklisted } from '@/features/auth/repository'
import config from '@/libs/config'
import { ApiError } from '@/libs/error'

interface AuthMiddleware {
  Variables: {
    user: AuthMe
    jwt: AuthJwtPayload
    access_token: string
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
      if (!payload || typeof payload.sub !== 'string' || BigInt(payload.sub) <= 0n) {
        throw new Error('Token verification failed')
      }

      const isBlacklist = await isTokenBlacklisted(token)
      if (isBlacklist) {
        throw new Error('Token is invalid, please login again')
      }

      const userId = payload.sub
      const user = await getMeByIdCache(BigInt(userId))
      if (!user) {
        throw new Error('User not found')
      }

      ctx.set('user', user)
      ctx.set('jwt', payload)
      ctx.set('access_token', token)

      await next()
    }
    catch (err) {
      throw new ApiError(status.UNAUTHORIZED, (err as Error).message)
    }
  })
}

export default auth
