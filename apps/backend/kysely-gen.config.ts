import type { Config } from 'kysely-codegen'
import config, { initConfig } from '@/libs/config'

initConfig(true)

const conf = config()

const codeGenConfig: Config = {
  dialect: 'mysql',
  camelCase: false,
  url: `mysql://${conf.DB_USER}:${conf.DB_PASSWORD}@${conf.DB_HOST}:${conf.DB_PORT}/${conf.DB_NAME}`,
  outFile: './src/types/database.ts',
}

export default codeGenConfig
