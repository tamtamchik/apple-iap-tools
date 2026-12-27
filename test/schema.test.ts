import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import ts from 'typescript'
import { assert, describe, expect, it } from 'vitest'

import api from './schemas/appstoreserverapi.json'
import notifications from './schemas/appstoreservernotifications.json'
import retention from './schemas/retentionmessaging.json'

interface Schema {
  type?: string
  route?: string
  code?: number
  fields?: Record<string, string>
  values?: string[]
  query?: Record<string, string | string[]>
}

// Read the published declarations. A type in a source file can be missing from the package exports.
const entry = 'packages/types/dist/index.d.mts'
const program = ts.createProgram([entry], { types: [], strictNullChecks: true, skipLibCheck: true })
const checker = program.getTypeChecker()
const sourceFile = program.getSourceFile(entry)
assert.isDefined(sourceFile, entry)
const root = checker.getSymbolAtLocation(sourceFile)
assert.isDefined(root, `Missing module in ${entry}`)

function members(symbol: ts.Symbol) {
  const resolved = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
  return new Map(checker.getExportsOfModule(resolved).map(member => [member.name, member]))
}

const exportsByName = members(root)
function namespace(name: string) {
  const symbol = exportsByName.get(name)
  assert.isDefined(symbol, `Missing export ${name}`)
  return members(symbol)
}

const shared = new Map([...namespace('Body'), ...namespace('Transaction')])
const server = new Map([...shared, ...namespace('Requests')])
const messaging = namespace('RetentionMessaging')

const aliases: Record<string, string> = {
  JWSTransactionDecodedPayload: 'jwsTransactionDecodedPayload',
  JWSRenewalInfoDecodedPayload: 'jwsRenewalInfoDecodedPayload',
  RenewalCommitmentInfo: 'renewalCommitmentInfo',
  TransactionCommitmentInfo: 'transactionCommitmentInfo',
  type: 'productType',
  lastTransactionsItem: 'LastTransactionsItem',
  sendAttemptItem: 'SendAttemptItem',
  sendAttemptResult: 'SendAttemptResult',
}

// Your code supplies these objects, so the types require fields that Apple marks as optional.
const inputs = new Set([
  'responseBodyV2',
  'RealtimeRequestBody',
  'message',
  'advancedCommerceInfo',
  'promotionalOffer',
])

function literals(type: ts.Type): string[] {
  if (type.isUnion()) return type.types.flatMap(literals)
  if (type.isStringLiteral() || type.isNumberLiteral()) return [String(type.value)]
  if (type.flags & ts.TypeFlags.BooleanLiteral) return [checker.typeToString(type)]
  return []
}

function checkType(
  label: string,
  type: ts.Type,
  expected: string,
  symbols: Map<string, ts.Symbol>,
): void {
  expect(type.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown | ts.TypeFlags.Never), label).toBe(0)
  if (expected.startsWith('[')) {
    expect(checker.isArrayType(type), label).toBe(true)
    const element = type.getNumberIndexType()
    assert.isDefined(element, label)
    checkType(`${label}[]`, element, expected.slice(1, -1), symbols)
    return
  }
  const primitives: Record<string, ts.Type> = {
    int32: checker.getNumberType(),
    int64: checker.getNumberType(),
    integer: checker.getNumberType(),
    timestamp: checker.getNumberType(),
    boolean: checker.getBooleanType(),
    string: checker.getStringType(),
    uuid: checker.getStringType(),
  }
  const symbol = symbols.get(expected) ?? symbols.get(aliases[expected])
  const target = primitives[expected] ?? (symbol && checker.getDeclaredTypeOfSymbol(symbol))
  assert.isDefined(target, `${label} has an unknown type ${expected}`)
  expect(checker.isTypeAssignableTo(type, target), `${label} must match ${expected}`).toBe(true)
}

function checkSchema(
  schema: Record<string, Schema | string>,
  symbols: Map<string, ts.Symbol>,
  errorCodes?: ts.Symbol,
) {
  const errors = errorCodes && members(errorCodes)
  for (const [title, item] of Object.entries(schema)) {
    if (typeof item === 'string' || item.route) continue
    if (item.code !== undefined) {
      const field = errors?.get(title)
      assert.isDefined(field, title)
      expect(literals(checker.getTypeOfSymbol(field)), title).toEqual([String(item.code)])
      continue
    }

    const symbol = symbols.get(title) ?? symbols.get(aliases[title])
    assert.isDefined(symbol, title)
    const type = checker.getDeclaredTypeOfSymbol(symbol)
    if (!item.values && item.type && item.type !== 'object') {
      checkType(title, type, item.type, symbols)
    }
    if (item.values) {
      const expected = [...item.values]
      // The client also accepts the previous spelling from older responses.
      if (title === 'sendAttemptResult' && symbols === server) expected.push('SSL_ISSUE')
      expect(literals(type).sort(), title).toEqual(expected.sort())
    }
    for (const [key, spec] of Object.entries(item.fields ?? {})) {
      if (key === 'Any Key?') {
        const value = type.getStringIndexType()
        assert.isDefined(value, title)
        expect(checker.typeToString(value), title).toBe('number')
        continue
      }
      const name = key.replace(/\?$/, '')
      const field = type.getProperty(name)
      const label = `${title}.${name}`
      assert.isDefined(field, label)
      const optional = (field.flags & ts.SymbolFlags.Optional) !== 0
      if (!inputs.has(title)) expect(optional, label).toBe(key.endsWith('?'))
      else if (!key.endsWith('?')) expect(optional, label).toBe(false)
      const fieldType = checker.getNonNullableType(checker.getTypeOfSymbol(field))
      checkType(label, fieldType, spec, symbols)
    }
  }
}

describe('Apple schema coverage', () => {
  it('exports the notification types and every V2 value', () => checkSchema(notifications, shared))
  it('exports the Server API types, values and errors', () =>
    checkSchema(api, server, exportsByName.get('ErrorCode')))
  it('exports the retention types, values and errors', () =>
    checkSchema(retention, messaging, messaging.get('ErrorCode')))

  it('accepts all query parameters and filter values', () => {
    for (const [name, endpoint] of Object.entries(api)) {
      if (
        typeof endpoint === 'string' ||
        !('query' in endpoint) ||
        !('sort?' in endpoint.query || 'limit?' in endpoint.query)
      )
        continue
      const query = 'sort?' in endpoint.query ? 'HistoryQuery' : 'GroupMembersQuery'
      const symbol = server.get(query)
      assert.isDefined(symbol, query)
      const type = checker.getDeclaredTypeOfSymbol(symbol)
      for (const [key, spec] of Object.entries(endpoint.query)) {
        const field = type.getProperty(key.replace(/\?$/, ''))
        assert.isDefined(field, `${name}.${key}`)
        const expected = Array.isArray(spec)
          ? spec
          : spec === 'inAppOwnershipType'
            ? api.inAppOwnershipType.values
            : undefined
        if (expected)
          expect(literals(checker.getTypeOfSymbol(field)).sort(), key).toEqual([...expected].sort())
      }
    }
  })
})

describe('Apple references', () => {
  const versions = new Map<string, Set<string>>()
  for (const dir of ['tools', 'types']) {
    const source = join('packages', dir, 'src')
    for (const file of readdirSync(source, { recursive: true, encoding: 'utf8' })) {
      if (!file.endsWith('.ts')) continue
      const code = readFileSync(join(source, file), 'utf8')
      for (const [comment] of code.matchAll(/\/\*\*[\s\S]*?\*\//g)) {
        const version = comment.match(/@version (.+)/)?.[1]
        if (!version) continue
        for (const [, path] of comment.matchAll(
          /@link https:\/\/developer\.apple\.com\/documentation\/(\S+)/g,
        )) {
          const values = versions.get(path) ?? new Set<string>()
          for (const value of version.matchAll(/(\d+\.\d+)\+/g)) values.add(value[1])
          versions.set(path, values)
        }
      }
    }
  }

  for (const [framework, schema] of Object.entries({
    appstoreserverapi: api,
    appstoreservernotifications: notifications,
    retentionmessaging: retention,
  })) {
    it(`links each ${framework} symbol to its first version`, () => {
      for (const [title, item] of Object.entries(schema)) {
        if (typeof item === 'string') continue
        const url = `${framework}/${title.toLowerCase().replaceAll(' ', '-')}`
        expect(versions.get(url), url).toContain(item.since)
      }
    })
  }
})
