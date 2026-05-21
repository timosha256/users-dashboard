import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

const fsdBoundaries = [
  {
    target: ['src/shared/**/*.{ts,tsx}'],
    patterns: ['@/entities/*', '@/features/*', '@/widgets/*', '@/pages/*', '@/app/*'],
    message: 'shared layer must not import from upper layers',
  },
  {
    target: ['src/entities/**/*.{ts,tsx}'],
    patterns: ['@/features/*', '@/widgets/*', '@/pages/*', '@/app/*'],
    message: 'entities layer must not import from upper layers',
  },
  {
    target: ['src/features/**/*.{ts,tsx}'],
    patterns: ['@/widgets/*', '@/pages/*', '@/app/*'],
    message: 'features layer must not import from upper layers',
  },
  {
    target: ['src/widgets/**/*.{ts,tsx}'],
    patterns: ['@/pages/*', '@/app/*'],
    message: 'widgets layer must not import from upper layers',
  },
  {
    target: ['src/pages/**/*.{ts,tsx}'],
    patterns: ['@/app/*'],
    message: 'pages layer must not import from app layer',
  },
]

export default defineConfig([
  globalIgnores(['dist', 'node_modules', 'coverage']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'separate-type-imports' },
      ],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      'react-refresh/only-export-components': 'off',
    },
  },
  ...fsdBoundaries.map(({ target, patterns, message }) => ({
    files: target,
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: patterns.map((pattern) => ({ group: [pattern], message })),
        },
      ],
    },
  })),
])
