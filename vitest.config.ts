import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { defineConfig } from 'vitest/config'

// Measure source coverage for workspace imports. The package checks load the built archives.
const packages = resolve(import.meta.dirname, 'packages')
const alias = Object.fromEntries(
  readdirSync(packages).flatMap(dir => {
    const entry = resolve(packages, dir, 'src/index.ts')
    if (!existsSync(entry)) return []
    const manifest = readFileSync(resolve(packages, dir, 'package.json'), 'utf8')
    return [[JSON.parse(manifest).name, entry]]
  }),
)

export default defineConfig({
  test: {
    alias,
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
