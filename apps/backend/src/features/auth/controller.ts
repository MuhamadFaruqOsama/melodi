import type { AuthJwtPayload } from '@wiyora/shared/types/auth'
import type { Context } from 'hono'
import { add, getUnixTime } from 'date-fns'
import { deleteCookie, getCookie, setCookie } from 'hono/cookie'
import { sign } from 'hono/jwt'
import status from 'http-status'
import { parse } from 'tinyduration'
import { IS_PRODUCTION } from '@/constants/app'
import config from '@/libs/config'
import { ApiError } from '@/libs/error'
import { getEmailDomain } from '@/utils/auth'
import { getRandomState, nanoid } from '@/utils/random'
import { response } from '@/utils/response'
import Google from './google'
import { blacklistToken, getByEmail, getPermissionByUserId, getVerification, setVerification, updateLastSignIn } from './repository'

export function googleRedirect(c: Context) {
  const state = getRandomState()
  const auth = new Google({
    state,
  })

  setCookie(c, 'state', state, {
    maxAge: 60 * 5, // 5 minutes
    httpOnly: true,
    path: '/',
    secure: IS_PRODUCTION,
  })

  return c.redirect(auth.redirect())
}

export async function googleCallback(c: Context) {
  const conf = config()
  const token = nanoid(32)

  try {
    const error = c.req.query('error')
    if (error) {
      switch (error) {
        case 'access_denied':
          throw new Error('You have denied access to your Google account.')
        case 'invalid_request':
          throw new Error('The authentication request is invalid, please try again later.')
        case 'unauthorized_client':
          throw new Error('The client is not authorized to request an authorization code.')
        case 'unsupported_response_type':
          throw new Error('The response type is not supported by the authorization server.')
        case 'invalid_scope':
          throw new Error('The requested scope is invalid, unknown, or malformed.')
        case 'server_error':
          throw new Error('The authorization server encountered an error, please try again later.')
        case 'temporarily_unavailable':
          throw new Error('The authorization server is temporarily unavailable, please try again later.')
        default:
          throw new Error('An error occurred during Google authentication, please try again later.')
      }
    }

    const code = c.req.query('code')
    const state = c.req.query('state')
    const storedState = getCookie(c, 'state')
    if (!code || state !== storedState) {
      throw new Error('Request is invalid, please try again later.')
    }

    deleteCookie(c, 'state')
    const auth = new Google({
      code,
    })

    await auth.getUserData()
    if (!auth.user) {
      throw new Error('Failed to get user data from Google, please try again later.')
    }

    const userDomain = getEmailDomain(auth.user.email)
    const allowedDomain = conf.AUTH_ALLOWED_DOMAINS
    if (!userDomain || (allowedDomain.length > 0 && !allowedDomain.includes(userDomain))) {
      throw new Error('Your email is not allowed to access this application.')
    }

    const user = await getByEmail(auth.user.email)
    if (!user) {
      throw new Error('Cannot find your account, please contact the administrator.')
    }

    const permissions = await getPermissionByUserId(user.id)
    await updateLastSignIn(user.id, auth.user.picture)

    const now = new Date()
    const duration = parse(conf.AUTH_JWT_EXPIRES_IN)
    const expDate = add(now, duration)

    const payload: AuthJwtPayload = {
      sub: user.id,
      email: user.email,
      exp: getUnixTime(expDate),
      iat: getUnixTime(now),
      nbf: getUnixTime(now),
    }

    const jwtToken = await sign(payload, conf.AUTH_JWT_SECRET)

    await setVerification(token, {
      message: 'Login successful!',
      data: {
        access_token: jwtToken,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          avatar: user.avatar,
          permissions,
        },
      },
    })
  }
  catch (error) {
    const message = (error as Error).message || 'An unknown error occurred, please try again later.'
    await setVerification(token, {
      message,
    })
  }

  const redirectUrl = new URL(conf.AUTH_FRONTEND_LOGIN_URL)
  redirectUrl.searchParams.set('token', token)
  return c.redirect(redirectUrl.toString())
}

export async function verifyToken(c: Context, token: string) {
  const payload = await getVerification(token)
  if (!payload) {
    throw new ApiError(status.UNPROCESSABLE_ENTITY, 'Invalid token')
  }

  const { message, data } = payload
  return response({
    c,
    message,
    data,
  })
}

export async function logout(c: Context, token: string, jwt: AuthJwtPayload) {
  await blacklistToken(token, jwt.exp)

  return response({
    c,
    message: 'User logged out successfully',
    data: null,
  })
}
