import type { Kysely } from 'kysely'
import { sql } from 'kysely'

export async function up(db: Kysely<any>): Promise<void> {
  await db.transaction().execute(async (trx) => {
    await trx.schema
      .createTable('permissions')
      .addColumn('id', 'bigint', col => col.primaryKey().unsigned())
      .addColumn('slug', 'varchar(32)', col => col.unique().notNull())
      .addColumn('created_at', 'timestamp', col => col.defaultTo(sql`CURRENT_TIMESTAMP`).notNull())
      .execute()

    await trx.schema
      .createTable('roles')
      .addColumn('id', 'bigint', col => col.primaryKey().unsigned())
      .addColumn('slug', 'varchar(16)', col => col.unique().notNull())
      .addColumn('created_at', 'timestamp', col => col.defaultTo(sql`CURRENT_TIMESTAMP`).notNull())
      .execute()

    await trx.schema
      .createTable('user_roles')
      .addColumn('id', 'bigint', col => col.primaryKey().unsigned())
      .addColumn('role_id', 'bigint', col => col.unsigned().notNull().references('roles.id').onDelete('cascade'))
      .addColumn('user_id', 'bigint', col => col.unsigned().notNull().references('users.id').onDelete('cascade'))
      .addColumn('created_at', 'timestamp', col => col.defaultTo(sql`CURRENT_TIMESTAMP`).notNull())
      .execute()

    await trx.schema
      .createTable('user_permissions')
      .addColumn('id', 'bigint', col => col.primaryKey().unsigned())
      .addColumn('permission_id', 'bigint', col => col.unsigned().notNull().references('permissions.id').onDelete('cascade'))
      .addColumn('user_id', 'bigint', col => col.unsigned().notNull().references('users.id').onDelete('cascade'))
      .addColumn('created_at', 'timestamp', col => col.defaultTo(sql`CURRENT_TIMESTAMP`).notNull())
      .execute()

    await trx.schema
      .createTable('role_permissions')
      .addColumn('id', 'bigint', col => col.primaryKey().unsigned())
      .addColumn('role_id', 'bigint', col => col.unsigned().notNull().references('roles.id').onDelete('cascade'))
      .addColumn('permission_id', 'bigint', col => col.unsigned().notNull().references('permissions.id').onDelete('cascade'))
      .addColumn('created_at', 'timestamp', col => col.defaultTo(sql`CURRENT_TIMESTAMP`).notNull())
      .execute()
  })
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.transaction().execute(async (trx) => {
    await trx.schema.dropTable('role_permissions').execute()
    await trx.schema.dropTable('user_permissions').execute()
    await trx.schema.dropTable('user_roles').execute()
    await trx.schema.dropTable('roles').execute()
    await trx.schema.dropTable('permissions').execute()
  })
}
