import process from 'node:process'
import { z } from 'zod'
import { getFirstZodErrorMessage } from '@/utils/zod'
import logger from './logger'

const envVarsSchema = z.object({
  NODE_ENV: z.union([z.literal('production'), z.literal('development')]).default('development'),
  PORT: z.coerce.number().default(3000),
})

export type EnvVarsSchemaType = z.infer<typeof envVarsSchema>

let valConfig: EnvVarsSchemaType | undefined

export function initConfig() {
  const parseConfig = envVarsSchema.safeParse(process.env)
  if (!parseConfig.success) {
    logger.error('Invalid environment variables...')
    logger.error(getFirstZodErrorMessage(parseConfig.error, true))
    logger.error('Exiting...')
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
