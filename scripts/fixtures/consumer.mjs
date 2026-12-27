import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const id = process.argv[2]
const require = createRequire(import.meta.url)
const root = resolve('node_modules', id)
const targets = require(resolve(root, 'package.json')).exports['.']

assert.equal(fileURLToPath(import.meta.resolve(id)), resolve(root, targets.import.default))
assert.equal(require.resolve(id), resolve(root, targets.require.default))

const esm = await import(id)
const commonjs = require(id)
assert.ok(Object.keys(esm).length)
assert.deepEqual(Object.keys(esm).sort(), Object.keys(commonjs).sort())

if (id === '@tamtamchik/apple-iap-tools') {
  const tools = '@tamtamchik/app-store-server-tools'
  for (const [legacy, current] of [
    [esm, await import(tools)],
    [commonjs, require(tools)],
  ]) {
    assert.deepEqual(Object.keys(legacy).sort(), Object.keys(current).sort())
    for (const key of Object.keys(current)) assert.equal(legacy[key], current[key])
    assert.equal(legacy.ServerNotificationsV2.Body.notificationType.UNCLAIM_SEATS, 'UNCLAIM_SEATS')
    assert.equal(typeof legacy.verifyReceipt, 'function')
    assert.equal(typeof legacy.RetentionMessaging.decode, 'function')
  }
}
