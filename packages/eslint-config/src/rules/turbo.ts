import type { Linter } from 'eslint'

// reference: https://turborepo.com/docs/reference/eslint-plugin-turbo

const turboRules: Linter.RulesRecord = {
  'turbo/no-undeclared-env-vars': 'warn',
}

export default turboRules
