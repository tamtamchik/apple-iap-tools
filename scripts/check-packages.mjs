import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const npm = (cwd, ...args) =>
  execFileSync(process.execPath, [process.env.npm_execpath, ...args], { cwd, encoding: 'utf8' })

function checkPackages(dir) {
  const archives = Object.values(
    JSON.parse(
      npm(
        process.cwd(),
        'pack',
        '--workspaces',
        '--json',
        '--ignore-scripts',
        '--pack-destination',
        dir,
      ),
    ),
  )
  const files = Object.fromEntries(archives.map(a => [a.name, `file:./${a.filename}`]))
  const modules = Object.fromEntries(archives.map(a => [a.name, a]))
  const packages = ['types', 'tools', 'compat']
  const manifest = name => JSON.parse(readFileSync(`packages/${name}/package.json`, 'utf8'))
  const byName = Object.fromEntries(packages.map(name => [name, manifest(name)]))

  for (const name of packages) {
    const pkg = byName[name]
    const targets = pkg.exports['.']
    const contents = new Set(modules[pkg.name].files.map(file => `./${file.path}`))
    for (const [condition, extension, declaration] of [
      ['import', '.mjs', '.d.mts'],
      ['require', '.js', '.d.ts'],
    ]) {
      const entry = targets[condition]
      assert.ok(
        entry.default.endsWith(extension) && contents.has(entry.default),
        `${pkg.name} ${condition}`,
      )
      assert.ok(
        entry.types.endsWith(declaration) && contents.has(entry.types),
        `${pkg.name} ${declaration}`,
      )
    }
    assert.equal(pkg.main, targets.require.default)
    assert.equal(pkg.module, targets.import.default)
    assert.equal(pkg.types, targets.require.types)
    const target = join(dir, name)
    mkdirSync(target)
    const dependencies = {}
    function include(id) {
      if (dependencies[id]) return
      if (!files[id]) throw new Error(`Missing local archive for ${id}`)
      dependencies[id] = files[id].replace('./', '../')
      const local = Object.values(byName).find(item => item.name === id)
      for (const [dependency, version] of Object.entries(local.dependencies ?? {})) {
        if (!dependency.startsWith('@tamtamchik/')) continue
        if (modules[dependency]?.version !== version)
          throw new Error(`Check the workspace version for ${dependency}`)
        include(dependency)
      }
    }
    include(pkg.name)
    writeFileSync(join(target, 'package.json'), JSON.stringify({ private: true, dependencies }))
    npm(target, 'install', '--ignore-scripts', '--no-fund', '--no-audit', '--prefer-offline')
    npm(target, 'ls', '--all')
    copyFileSync('scripts/fixtures/consumer.mjs', join(target, 'consumer.mjs'))
    execFileSync(process.execPath, ['consumer.mjs', pkg.name], { cwd: target, stdio: 'inherit' })
    console.log('Verified', pkg.name)
  }

  const app = join(dir, 'compat')
  for (const extension of ['mts', 'cts']) {
    copyFileSync('scripts/fixtures/consumer.ts', join(app, `consumer.${extension}`))
  }
  execFileSync(
    process.execPath,
    [
      resolve('node_modules/typescript/bin/tsc'),
      '--ignoreConfig',
      '--noEmit',
      '--strict',
      '--module',
      'NodeNext',
      '--target',
      'ES2022',
      'consumer.mts',
      'consumer.cts',
    ],
    { cwd: app, stdio: 'inherit' },
  )
  console.log('Verified ESM and CommonJS declarations')
}

// Keep the consumers outside the workspace. Otherwise Node finds undeclared dependencies in its node_modules.
const dir = mkdtempSync(join(realpathSync(tmpdir()), 'package-check-'))
try {
  checkPackages(dir)
} finally {
  rmSync(dir, { recursive: true, force: true, maxRetries: 3 })
}
