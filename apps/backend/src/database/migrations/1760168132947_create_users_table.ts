import type { Kysely } from 'kysely'
import { sql } from 'kysely'

export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createTable('users')
    .addColumn('id', 'bigint', col => col.primaryKey().unsigned())
    .addColumn('name', 'varchar(128)', col => col.notNull())
    .addColumn('email', 'varchar(128)', col => col.notNull().unique())
    .addColumn('avatar', 'varchar(128)')
    .addColumn('last_logged_in', 'timestamp')
    .addColumn('created_at', 'timestamp', col => col.defaultTo(sql`CURRENT_TIMESTAMP`).notNull())
    .addColumn('updated_at', 'timestamp')
    .execute()
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema
    .dropTable('users')
    .execute()
}
