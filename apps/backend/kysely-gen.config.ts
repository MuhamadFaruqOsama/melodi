import type { Config } from 'kysely-codegen'
import config, { initConfig } from '@/libs/config'
import { OUTPUT_FILE } from './kysely-gen.cleanup'

initConfig(true)

const conf = config()

const codeGenConfig: Config = {
  dialect: 'mysql',
  camelCase: false,
  url: `mysql://${conf.DB_USER}:${conf.DB_PASSWORD}@${conf.DB_HOST}:${conf.DB_PORT}/${conf.DB_NAME}`,
  outFile: OUTPUT_FILE,
  overrides: {
    columns: {
      'permissions.slug': 'Permission',
    },
  },
  customImports: {
    Permission: '@wiyora/shared/constants/auth',
  },
}

export default codeGenConfig
