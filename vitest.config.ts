import { resolve } from 'node:path'

import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    // Measure source coverage for the types package. The package checks load the built archives.
    alias: {
      '@tamtamchik/app-store-server-types': resolve(
        import.meta.dirname,
        'packages/types/src/index.ts',
      ),
    },
    include: ['test/**/*.test.ts'],
    coverage: {
      include: ['packages/*/src/**/*.ts'],
      thresholds: {
        lines: 100,
        branches: 100,
        functions: 100,
        statements: 100,
        perFile: true,
      },
    },
  },
})
