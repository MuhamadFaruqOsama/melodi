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
  REDIS_HOST: z.string().default('localhost'),
  REDIS_PORT: z.coerce.number().default(6379),
  REDIS_USERNAME: z.string().default(''),
  REDIS_PASSWORD: z.string().default(''),
  REDIS_DB: z.coerce.number().min(0, { message: 'REDIS_DB must be 0 or greater' }).default(0),
  SWAGGER_USER: z.string().default(''),
  SWAGGER_PASSWORD: z.string().default(''),
  GOOGLE_CLIENT_ID: z.string(),
  GOOGLE_CLIENT_SECRET: z.string(),
  GOOGLE_CALLBACK_URL: z.url(),
  AUTH_ALLOWED_DOMAINS: z
    .string()
    .default('')
    .transform(val =>
      val
        .split(',')
        .map(domain => domain.trim())
        .filter(domain => domain.length > 0),
    )
    .refine(
      domains => domains.every(domain => /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(domain)),
      { message: 'One or more domains are invalid in AUTH_ALLOWED_DOMAINS' },
    ),
  AUTH_FRONTEND_LOGIN_URL: z.url().default('http://localhost:5173/login'),
  AUTH_JWT_SECRET: z.string().min(32, { message: 'AUTH_JWT_SECRET must be at least 32 characters long' }),
  AUTH_JWT_EXPIRES_IN: z.iso.duration().default('P7D'),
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
