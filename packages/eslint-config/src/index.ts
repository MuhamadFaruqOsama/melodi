import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import turboPlugin from 'eslint-plugin-turbo'
import stylisticPlugin from '@stylistic/eslint-plugin'
import importPlugin from 'eslint-plugin-import-x'

import javascriptRules from './rules/javascript'
import typescriptRules from './rules/typescript'
import importRules from './rules/import'
import stylisticRules from './rules/stylistic'

const IGNORE_PATTERNS = [
  'dist',
  'node_modules',
  'build',
  '.git',
  '.turbo',
]

const jsRules = {
  ...javascriptRules,
  ...typescriptRules,
  ...importRules,
  ...stylisticRules,
}

const jsPlugins = {
  '@stylistic': stylisticPlugin,
  '@typescript-eslint': tseslint.plugin,
  import: importPlugin,
  turbo: turboPlugin,
}

const eslintConfig = defineConfig([
  globalIgnores(IGNORE_PATTERNS),
  {
    name: 'javascript',
    files: ['**/*.{js,ts,tsx}'],
    languageOptions: {
      sourceType: 'module',
      ecmaVersion: 2020,
      parser: tseslint.parser,
      parserOptions: {
        project: true,
        parser: tseslint.parser,
      },
      globals: {
        ...globals.browser,
      },
    },
    // @ts-expect-error
    plugins: jsPlugins,
    rules: jsRules,
  }
])

export default eslintConfig
