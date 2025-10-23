import process from 'node:process'
import { compress } from '@hono/bun-compress'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { trimTrailingSlash } from 'hono/trailing-slash'
import logging from '@/middlewares/logging'
import config, { initConfig } from './libs/config'
import db, { initDB } from './libs/database'
import logger from './libs/logger'
import redis, { initRedis } from './libs/redis'
import version, { initVersion } from './libs/version'
import { Server } from './server'
import './utils/zod'

// eslint-disable-next-line no-extend-native
BigInt.prototype.toJSON = function () {
  return this.toString()
}

logger.info('Parsing environment variables...')
initConfig()
initVersion()
logger.info(`Backend version: ${version()}`)

logger.info('Initializing database...')
initDB()

logger.info('Initializing redis...')
initRedis()

logger.info('Starting backend server...')
const app = new Hono()

app.use(logging())
app.use(cors())
app.use(compress())
app.use(trimTrailingSlash())

const server = new Server(app)
server.configure().catch((err: Error) => {
  logger.error({ err }, 'Error configuring server')
  process.exit(1)
})

const conf = config()

process.on('SIGTERM', () => {
  logger.info('SIGTERM signal received')
  logger.info('Closing http server')

  logger.info('Closing database connection...')
  db().destroy().catch((err: unknown) => {
    logger.error({ err }, 'Error destroying DB connection')
  })

  logger.info('Closing redis connection...')
  redis().close()

  logger.info('Exiting...')
  process.exit(0)
})

const serve = Bun.serve({
  port: conf.PORT,
  fetch: app.fetch,
})

logger.info(`Started ${serve.development ? 'development' : 'production'} server on ${serve.url}`)
