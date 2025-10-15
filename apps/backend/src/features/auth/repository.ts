import type { AuthMe } from '@wiyora/shared/types/auth'
import type { Selectable } from 'kysely'
import type { VerificationPayload } from './types'
import type { Users } from '@/types/database'
import { REDIS_KEYS } from '@/constants/redist'
import database from '@/libs/database'
import redis from '@/libs/redis'

export async function getByEmail(email: string): Promise<Selectable<Users> | undefined> {
  return database().selectFrom('users').selectAll().where('email', '=', email).executeTakeFirst()
}

export async function getById(id: number): Promise<Selectable<Users> | undefined> {
  return database().selectFrom('users').selectAll().where('id', '=', id).executeTakeFirst()
}

export async function getByIdCache(id: number): Promise<AuthMe | undefined> {
  const key = REDIS_KEYS.AUTH_USERS
  const userId = `${id}`

  const cached = await redis().hget(key, userId)
  if (cached) {
    return JSON.parse(cached) as AuthMe
  }

  const user = await database().selectFrom('users').select(['id', 'name', 'email', 'avatar']).where('id', '=', id).executeTakeFirst()
  if (user) {
    await redis().hset(key, userId, JSON.stringify(user))
    await redis().hexpire(key, 300, 'FIELDS', 1, userId)
  }

  return user
}

export async function updateLastSignIn(userId: number, avatar: string): Promise<void> {
  await database().updateTable('users').set({ last_logged_in: new Date(), avatar }).where('id', '=', userId).execute()
}

export async function setVerification(token: string, payload: VerificationPayload): Promise<void> {
  const key = REDIS_KEYS.AUTH_VERIFICATIONS
  await redis().hset(key, token, JSON.stringify(payload))
  await redis().hexpire(key, 300, 'FIELDS', 1, token) // expire in 5 minutes
}

export async function getVerification(token: string, isOnce = true): Promise<VerificationPayload | null> {
  const key = REDIS_KEYS.AUTH_VERIFICATIONS
  const data = await redis().hget(key, token)
  if (!data) {
    return null
  }

  if (isOnce) {
    await redis().hdel(key, token)
  }

  return JSON.parse(data) as VerificationPayload
}

export async function blacklistToken(token: string, exp: number): Promise<void> {
  const key = REDIS_KEYS.AUTH_JWT_BLACKLISTS
  const now = Math.floor(Date.now() / 1000)
  const ttl = exp - now
  if (ttl < 0) {
    return
  }

  await redis().hset(key, token, '1')
  await redis().hexpire(key, ttl, 'FIELDS', 1, token)
}

export async function isTokenBlacklisted(token: string): Promise<boolean> {
  return redis().hexists(REDIS_KEYS.AUTH_JWT_BLACKLISTS, token)
}
