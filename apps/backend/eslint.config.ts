import eslintConfig from '@wiyora/eslint-config'

export default [
  ...await eslintConfig,
  {
    ignores: ['./src/types/database.ts'],
  },
]
