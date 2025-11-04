import type { Kysely } from 'kysely'
import { PERMISSION } from '@wiyora/shared/constants/auth'
import { snowflake } from '@/utils/unique'

export async function seed(db: Kysely<any>): Promise<void> {
  await db.transaction().execute(async (trx) => {
    const users = [
      {
        id: 1430559779784232961n,
        name: 'Muhamad Faruq Osama',
        email: 'abdolslamet@gmail.com',
      },
    ]

    const permission = {
      id: 1430559779784232962n,
      slug: PERMISSION.SUPER_ADMIN,
    }

    const userPermissions = users.map(({ id }) => ({
      id: snowflake(),
      user_id: id,
      permission_id: permission.id,
    }))

    await trx.insertInto('users').values(users).execute()
    await trx.insertInto('permissions').values(permission).execute()
    await trx.insertInto('user_permissions').values(userPermissions).execute()
  })
}
