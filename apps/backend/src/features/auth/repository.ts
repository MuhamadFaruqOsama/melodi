import type { Selectable } from 'kysely'
import type { Users } from '@/types/database'
import database from '@/libs/database'

export async function getByEmail(email: string): Promise<Selectable<Users> | undefined> {
  return database().selectFrom('users').selectAll().where('email', '=', email).executeTakeFirst()
}

export async function updateLastSignIn(userId: number, avatar: string): Promise<void> {
  await database().updateTable('users').set({ last_logged_in: new Date(), avatar }).where('id', '=', userId).execute()
}
