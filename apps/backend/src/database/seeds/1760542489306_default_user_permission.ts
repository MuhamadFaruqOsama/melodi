import type { Kysely } from 'kysely'
import { PERMISSION } from '@wiyora/shared/constants/auth'
import { snowflake } from '@/utils/unique'

export async function seed(db: Kysely<any>): Promise<void> {
  await db.transaction().execute(async (trx) => {
    const users = [
      {
        id: 1430559779780038656n,
        name: 'Muhamad Rizal Arfiyan',
        email: 'rizal.arfiyan.23@gmail.com',
      },
      {
        id: 1430559779784232961n,
        name: 'Muhammad Iqbal',
        email: 'muh.iqbalg1@gmail.com',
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
