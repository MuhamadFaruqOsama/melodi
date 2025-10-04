import { defineConfig } from 'kysely-ctl'
import { initConfig } from '@/libs/config'
import database, { initDB } from '@/libs/database'

initConfig(true)
initDB(true)

export default defineConfig({
  kysely: database(),
  destroyOnExit: true,
  migrations: {
    migrationFolder: 'src/database/migrations',
  },
  seeds: {
    seedFolder: 'src/database/seeds',
  },
})
