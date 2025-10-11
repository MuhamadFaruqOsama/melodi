import type { Context } from 'hono'
import { getCookie, setCookie } from 'hono/cookie'
import status from 'http-status'
import { IS_PRODUCTION } from '@/constants/app'
import { ApiError } from '@/libs/error'
import { getRandomState } from '@/utils/random'
import { response } from '@/utils/response'
import Google from './google'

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
  const code = c.req.query('code')
  if (!code) {
    throw new ApiError(status.BAD_REQUEST, 'Request is invalid')
  }

  const auth = new Google({
    code,
  })

  const state = c.req.query('state')
  const storedState = getCookie(c, 'state')
  if (state !== storedState) {
    throw new ApiError(status.UNAUTHORIZED)
  }

  await auth.getUserData()

  return response({
    c,
    message: 'Login successful',
    data: auth.user,
  })
}
