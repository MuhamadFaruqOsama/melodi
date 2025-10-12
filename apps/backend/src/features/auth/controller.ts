import type { Context } from 'hono'
import { add, getUnixTime } from 'date-fns'
import { deleteCookie, getCookie, setCookie } from 'hono/cookie'
import { sign } from 'hono/jwt'
import { parse } from 'tinyduration'
import { IS_PRODUCTION } from '@/constants/app'
import config from '@/libs/config'
import { getEmailDomain } from '@/utils/auth'
import { toBase64 } from '@/utils/encrypt'
import { getRandomState } from '@/utils/random'
import Google from './google'
import { getByEmail, updateLastSignIn } from './repository'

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
  let message = ''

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

    await updateLastSignIn(user.id, auth.user.picture)

    const now = new Date()
    const duration = parse(conf.AUTH_JWT_EXPIRES_IN)
    const expDate = add(now, duration)
    const token = await sign({
      email: user.email,
      sub: user.id,
      exp: getUnixTime(expDate),
      iat: getUnixTime(now),
      nbf: getUnixTime(now),
    }, conf.AUTH_JWT_SECRET)

    setCookie(c, 'token', token, {
      maxAge: duration?.seconds ?? 0,
      httpOnly: true,
      path: '/',
      secure: IS_PRODUCTION,
    })

    message = 'Login successful!'
  }
  catch (error) {
    message = (error as Error).message || 'An unknown error occurred, please try again later.'
  }

  // TODO: change to token or anything, if valid return to the dashboard, otherwise return message
  const redirectUrl = new URL(conf.AUTH_FRONTEND_LOGIN_URL)
  redirectUrl.searchParams.set('message', toBase64(message))
  return c.redirect(redirectUrl.toString())
}
