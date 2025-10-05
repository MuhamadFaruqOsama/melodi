import eslintConfig from '@wiyora/eslint-config/react'

export default [
  ...await eslintConfig,
  {
    ignores: ['./src/routeTree.gen.ts'],
  },
]
