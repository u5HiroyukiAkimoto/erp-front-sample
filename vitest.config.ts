import { defineVitestConfig } from '@nuxt/test-utils/config'
import { coverageConfigDefaults } from 'vitest/config'

export default defineVitestConfig({
  test: {
    environment: 'nuxt',
    pool: 'threads',
    poolOptions: {
      threads: {
        maxThreads: 4,
        minThreads: 1,
      },
    },
    fileParallelism: true,
    coverage: {
      exclude: [...coverageConfigDefaults.exclude, 'nuxt.config.ts'],
    },
    setupFiles: ['./test/setup.ts'],
  },
})
