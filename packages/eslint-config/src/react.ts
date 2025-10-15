import antfu from '@antfu/eslint-config'
import turbo from 'eslint-plugin-turbo'
import javascriptRules from './rules/javascript'

const config: ReturnType<typeof antfu> = antfu(
  {
    type: 'app',
    react: {
      // FIX later issue updated on 2025-09-26
      overrides: {
        'react/no-comment-textnodes': 'off',
        'react/jsx-no-comment-textnodes': 'warn',
        'react-hooks-extra/no-unnecessary-use-prefix': 'off',
        'react/no-unnecessary-use-prefix': 'warn',
        'react-hooks-extra/prefer-use-state-lazy-initialization': 'off',
        'react/prefer-use-state-lazy-initialization': 'warn',
      },
    },
    typescript: {
      tsconfigPath: './tsconfig.json',
      overridesTypeAware: {
        'ts/no-misused-promises': 'off',
        'ts/strict-boolean-expressions': 'off',
      },
      overrides: {
        'ts/no-unsafe-argument': 'off',
        'ts/no-unsafe-call': 'off',
        'ts/no-unsafe-assignment': 'off',
      },
    },
    formatters: {
      css: true,
      html: true,
    },
    unicorn: true,
    javascript: {
      overrides: javascriptRules,
    },
    stylistic: {
      indent: 2,
      quotes: 'single',
      semi: false,
      jsx: true,
    },
  },
  turbo.configs['flat/recommended'],
)

export default config
