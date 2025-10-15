import antfu from '@antfu/eslint-config'
import turbo from 'eslint-plugin-turbo'

import javascriptRules from './rules/javascript'

const config: ReturnType<typeof antfu> = antfu(
  {
    type: 'app',
    typescript: {
      tsconfigPath: './tsconfig.json',
      overridesTypeAware: {
        'ts/strict-boolean-expressions': 'off',
      },
    },
    unicorn: true,
    javascript: {
      overrides: javascriptRules,
    },
    stylistic: {
      indent: 2,
      quotes: 'single',
      semi: false,
    },
  },
  turbo.configs['flat/recommended'],
)

export default config
