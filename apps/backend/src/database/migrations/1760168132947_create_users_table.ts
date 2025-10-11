import type { Kysely } from 'kysely'
import { sql } from 'kysely'

export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createTable('users')
    .addColumn('id', 'bigint', col => col.primaryKey().autoIncrement())
    .addColumn('name', 'varchar(128)', col => col.notNull())
    .addColumn('email', 'varchar(128)', col => col.notNull().unique())
    .addColumn('avatar', 'varchar(128)')
    .addColumn('last_logged_in', 'datetime')
    .addColumn('created_at', 'datetime', col => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'datetime')
    .execute()
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema
    .dropTable('users')
    .execute()
}
