import process from 'node:process'
import { compress } from '@hono/bun-compress'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { inspectRoutes } from 'hono/dev'
import { trimTrailingSlash } from 'hono/trailing-slash'
import logging from '@/middlewares/logging'
import { IS_PRODUCTION } from './constants/app'
import config, { initConfig } from './libs/config'
import db, { initDB } from './libs/database'
import logger from './libs/logger'
import version, { initVersion } from './libs/version'
import { Server } from './server'
import './utils/zod'

logger.info('Parsing environment variables...')
initConfig()
initVersion()
logger.info(`Backend version: ${version()}`)

logger.info('Initializing database...')
initDB()

logger.info('Starting backend server...')
const app = new Hono()

app.use(logging())
app.use(cors())
app.use(compress())
app.use(trimTrailingSlash())

// TODO: get connection

const server = new Server(app)
server.configure()

const conf = config()

if (!IS_PRODUCTION) {
  logger.info('Available routes:')
  const routes = inspectRoutes(app).filter(({ isMiddleware }) => !isMiddleware)
  for (const route of routes) {
    logger.info(`- [${route.method}] ${route.path}`)
  }
}

process.on('SIGTERM', () => {
  logger.info('SIGTERM signal received')
  logger.info('Closing http server')

  // TODO: Close server if applicable

  db().destroy().catch((err: unknown) => {
    logger.error({ err }, 'Error destroying DB connection')
  })

  logger.info('Exiting...')
  process.exit(0)
})

const serve = Bun.serve({
  port: conf.PORT,
  fetch: app.fetch,
})

logger.info(`Started ${serve.development ? 'development' : 'production'} server on ${serve.url}`)
