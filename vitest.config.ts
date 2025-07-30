import { defineVitestConfig } from '@nuxt/test-utils/config'
import { coverageConfigDefaults } from 'vitest/config'

export default defineVitestConfig({
  test: {
    environment: 'nuxt',
    pool: 'threads',
    include: ['**/*.{test,spec}.{js,ts}', '**/__test__/**/*.{js,ts}'],
    exclude: [
      '**/tests/e2e/**',
      '**/playwright-report/**',
      '**/test-results/**',
      '**/node_modules/**',
      '**/dist/**',
    ],
    poolOptions: {
      threads: {
        maxThreads: 4,
        minThreads: 1,
      },
    },
    fileParallelism: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'json-summary', 'html'],
      reportsDirectory: './coverage',
      exclude: [
        ...coverageConfigDefaults.exclude,
        'nuxt.config.ts',
        'tailwind.config.ts',
        'vuetify.config.ts',
        'eslint.config.mjs',
        'vitest.config.ts',
        '**/node_modules/**',
        '**/.nuxt/**',
        '**/dist/**',
        '**/coverage/**',
        '**/*.config.*',
        '**/plugins/**',
        '**/middleware/**',
        '**/constants/**',
        '**/layouts/**',
        '**/types/**',
        '**/assets/**',
        '**/public/**',
        '**/server/**',
        '**/__test__/**',
        '**/test/**',
        '**/tests/e2e/**',
        '**/*.test.*',
        '**/*.spec.*',
      ],
      include: [
        'components/**/*.{js,ts,vue}',
        'composables/**/*.{js,ts}',
        'stores/**/*.{js,ts}',
        'constants/**/*.{js,ts}',
      ],
      all: true,
      thresholds: {
        global: {
          branches: 80,
          functions: 80,
          lines: 80,
          statements: 80,
        },
      },
    },
    setupFiles: ['./tests/setup.ts'],
  },
})
