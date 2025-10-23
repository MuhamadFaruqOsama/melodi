import type { JWTPayload } from 'hono/utils/jwt/types'
import type { Permission } from '../constants/auth'

export interface AuthMe {
  id: bigint
  name: string
  email: string
  avatar: string | null
  permissions: Permission[]
}

export interface AuthVerify {
  access_token: string
  user: AuthMe
}

export interface AuthJwtPayload extends JWTPayload {
  sub: bigint
  email: string
  exp: number
  iat: number
  nbf: number
}
