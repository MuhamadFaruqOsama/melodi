import process from 'node:process'
import { z } from 'zod'
import { getErrorPhrase } from '@/utils/zod'
import logger from './logger'

const envVarsSchema = z.object({
  PORT: z.coerce.number().default(3000),
  DB_NAME: z.string().default('wiyora'),
  DB_HOST: z.string().default('localhost'),
  DB_USER: z.string(),
  DB_PASSWORD: z.string(),
  DB_PORT: z.coerce.number().default(3306),
  DB_CONNECTION_LIMIT: z.coerce.number().min(1, { message: 'DB_CONNECTION_LIMIT must be greater than 0' }).default(50),
  DB_CONNECT_TIMEOUT: z.coerce.number().min(0, { message: 'DB_CONNECT_TIMEOUT must be 0 or greater' }).default(10000),
  DB_IDLE_TIMEOUT: z.coerce.number().min(0, { message: 'DB_IDLE_TIMEOUT must be 0 or greater' }).default(60000),
  DB_TIMEZONE: z.string().default('Z'),
  SWAGGER_USER: z.string().default(''),
  SWAGGER_PASSWORD: z.string().default(''),
  GOOGLE_CLIENT_ID: z.string(),
  GOOGLE_CLIENT_SECRET: z.string(),
  GOOGLE_CALLBACK_URL: z.url(),
})

export type EnvVarsSchemaType = z.infer<typeof envVarsSchema>

let valConfig: EnvVarsSchemaType | undefined

export function initConfig(skipLogger = false) {
  const parseConfig = envVarsSchema.safeParse(process.env)
  if (!parseConfig.success) {
    if (!skipLogger) {
      logger.error('Invalid environment variables...')
      logger.error(getErrorPhrase(parseConfig.error, true))
      logger.error('Exiting...')
    }
    process.exit(0)
  }

  valConfig = parseConfig.data
}

export function config() {
  if (!valConfig) {
    throw new Error('Config not initialized. Please call initConfig() first.')
  }

  return valConfig
}

export default config
