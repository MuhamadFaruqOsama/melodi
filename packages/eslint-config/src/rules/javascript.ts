import type { TypedFlatConfigItem } from '@antfu/eslint-config'
import process from 'node:process'

const isProduction = process.env.NODE_ENV === 'production'

const javascriptRules: TypedFlatConfigItem['rules'] = {
  'no-console': isProduction ? 'error' : 'off',
  'no-debugger': isProduction ? 'error' : 'off',
}

export default javascriptRules
