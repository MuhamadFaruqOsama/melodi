import type { JWTPayload } from 'hono/utils/jwt/types'

export interface AuthMe {
  id: number
  name: string
  email: string
  avatar: string | null
}

export interface AuthVerify {
  access_token: string
  user: AuthMe
}

export interface AuthJwtPayload extends JWTPayload {
  sub: number
  email: string
  exp: number
  iat: number
  nbf: number
}
