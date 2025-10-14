import type { Selectable } from 'kysely'
import type { Users } from '@/types/database'
import { REDIS_KEYS } from '@/constants/redist'
import database from '@/libs/database'
import redis from '@/libs/redis'

export async function getByEmail(email: string): Promise<Selectable<Users> | undefined> {
  return database().selectFrom('users').selectAll().where('email', '=', email).executeTakeFirst()
}

export async function updateLastSignIn(userId: number, avatar: string): Promise<void> {
  await database().updateTable('users').set({ last_logged_in: new Date(), avatar }).where('id', '=', userId).execute()
}

// TODO: add user response later
interface VerificationPayload {
  message: string
  token?: string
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
