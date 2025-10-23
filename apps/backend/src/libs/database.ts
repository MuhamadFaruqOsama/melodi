import type { DB } from '@/types/database'
import { Kysely, MysqlDialect } from 'kysely'
import { createPool } from 'mysql2'
import { IS_PRODUCTION } from '@/constants/app'
import config from './config'
import logger from './logger'

let dbInstance: Kysely<DB> | undefined

export function initDB(skipLogger = false) {
  const conf = config()
  const dialect = new MysqlDialect({
    pool: createPool({
      database: conf.DB_NAME,
      host: conf.DB_HOST,
      user: conf.DB_USER,
      password: conf.DB_PASSWORD,
      port: conf.DB_PORT,
      connectionLimit: conf.DB_CONNECTION_LIMIT,
      connectTimeout: conf.DB_CONNECT_TIMEOUT,
      idleTimeout: conf.DB_IDLE_TIMEOUT,
      timezone: conf.DB_TIMEZONE,
      typeCast: (field, next) => {
        if (field.type === 'LONGLONG' && field.length === 20) {
          const value = field.string()
          return value === null ? null : BigInt(value)
        }

        return next()
      },
    }),
  })

  dbInstance = new Kysely<DB>({
    dialect,
    log: (event) => {
      if (skipLogger) {
        return
      }

      const logData = {
        durationMs: event.queryDurationMillis,
        sql: event.query.sql,
        params: event.query.parameters,
      }

      if (event.level === 'error') {
        logger.error(logData, 'Query failed')
      }

      if (IS_PRODUCTION) {
        return
      }

      logger.info(logData, 'Query executed')
    },
  })
}

export function database() {
  if (!dbInstance) {
    throw new Error('Database not initialized. Please call initDB() first.')
  }

  return dbInstance
}

export default database
