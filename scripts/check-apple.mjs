import { readFile } from 'node:fs/promises'
import { isDeepStrictEqual } from 'node:util'

const origin = 'https://developer.apple.com/tutorials/data/documentation/'
const text = tokens => tokens.map(token => token.text).join('')

function fields(items) {
  return Object.fromEntries(
    items.map(item => {
      const values = item.attributes?.find(a => a.kind === 'allowedValues')?.values
      const name = item.name + (item.required ? '' : '?')
      return [name, values ?? text(item.type)]
    }),
  )
}

function schema(doc) {
  const section = kind => doc.primaryContentSections.find(s => s.kind === kind)
  const { introducedAt: since, deprecatedAt } = doc.metadata.platforms[0]
  if (!since) throw new Error(`Missing version for ${doc.metadata.title}`)
  const result = { since }
  const attributes = section('attributes')?.attributes
  if (attributes) result.constraints = Object.fromEntries(attributes.map(a => [a.kind, a.value]))
  if (deprecatedAt) result.deprecated = deprecatedAt

  const endpoint = section('restEndpoint')
  if (endpoint) {
    result.hosts = [
      ...new Set(
        doc.primaryContentSections
          .filter(s => s.kind === 'restEndpoint')
          .map(s => s.tokens.find(t => t.kind === 'baseURL')?.text)
          .filter(Boolean),
      ),
    ].sort()
    result.route = text(endpoint.tokens.filter(t => t.kind !== 'baseURL'))
    for (const s of doc.primaryContentSections.filter(s => s.kind === 'restParameters')) {
      result[s.source] = fields(s.items)
    }
    const body = section('restBody')
    if (body) {
      result.body = text(body.bodyContentType)
      result.mime = body.mimeType
    }
    const success = section('restResponses').items.find(i => i.status >= 200 && i.status < 300)
    result.status = success.status
    result.response = text(success.type ?? []) || 'void'
    return result
  }

  result.type = text(section('declarations').declarations[0].tokens).split(' ')[0]
  const properties = section('properties')
  const possible = section('possibleValues')
  if (properties) {
    result.fields = fields(properties.items)
    const deprecated = properties.items
      .filter(item => item.deprecated)
      .map(item => item.name)
      .sort()
    if (deprecated.length) result.deprecatedFields = deprecated
    if (result.fields['errorCode?']) {
      result.code = Number(result.fields['errorCode?'][0])
      if (!Number.isInteger(result.code))
        throw new Error(`Invalid error code for ${doc.metadata.title}`)
      delete result.fields
    }
  } else if (result.type === 'object') {
    throw new Error(`Missing properties for ${doc.metadata.title}`)
  }
  if (possible) result.values = possible.values.map(value => value.name).sort()
  return result
}

async function download(path) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(`${origin}${path}.json`, { signal: AbortSignal.timeout(20000) })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      return await response.json()
    } catch (error) {
      if (attempt === 3)
        throw new Error(`Cannot read Apple documentation for ${path}`, { cause: error })
      await new Promise(resolve => setTimeout(resolve, attempt * 1000))
    }
  }
}

const changelogs = {
  appstoreserverapi: 'app-store-server-api-changelog',
  appstoreservernotifications: 'app-store-server-notifications-changelog',
  retentionmessaging: 'retention-messaging-changelog',
}

async function collect(framework) {
  const prefix = `/documentation/${framework}/`
  const pending = []
  const seen = new Set()
  const records = {}
  function discover(doc) {
    for (const ref of Object.values(doc.references)) {
      if (!ref.url?.startsWith(prefix)) continue
      const name = ref.url.slice(prefix.length)
      if (
        ref.role !== 'symbol' &&
        ![
          'data-types',
          'error-codes',
          'advancedcommerce-datatypes',
          'transaction-data-types',
        ].includes(name)
      )
        continue
      if (name.includes('/') || seen.has(name)) continue
      if (
        framework === 'appstoreservernotifications' &&
        ['app-store-server-notifications-v1', 'notification_type'].includes(name)
      )
        continue
      if (!/^[a-z0-9_-]+$/.test(name)) throw new Error(`Unexpected Apple document name ${name}`)
      seen.add(name)
      pending.push(name)
    }
  }
  discover(await download(framework))
  const log = await download(`${framework}/${changelogs[framework]}`)
  const latest = log.primaryContentSections
    .flatMap(s => s.content ?? [])
    .find(item => item.type === 'heading' && item.level === 3)?.text
  if (!latest) throw new Error(`No changelog entries for ${framework}`)
  records.$changelog = latest
  while (pending.length) {
    const batch = pending.splice(0, 6)
    await Promise.all(
      batch.map(async name => {
        const doc = await download(`${framework}/${name}`)
        discover(doc)
        if (
          [
            'error-codes',
            'data-types',
            'advancedcommerce-datatypes',
            'transaction-data-types',
          ].includes(name)
        )
          return
        const title = doc.metadata.title
        if (!title || Object.hasOwn(records, title))
          throw new Error(`Invalid Apple document title ${title}`)
        records[title] = schema(doc)
      }),
    )
  }
  if (Object.keys(records).length < 2) throw new Error(`No symbols found for ${framework}`)
  return Object.fromEntries(
    Object.keys(records)
      .sort()
      .map(key => [key, records[key]]),
  )
}

for (const framework of Object.keys(changelogs)) {
  const file = new URL(`../test/schemas/${framework}.json`, import.meta.url)
  const current = await collect(framework)
  const expected = JSON.parse(await readFile(file, 'utf8'))
  for (const key of new Set([...Object.keys(expected), ...Object.keys(current)])) {
    if (isDeepStrictEqual(expected[key], current[key])) continue
    console.error(
      framework,
      key,
      '\n  snapshot',
      JSON.stringify(expected[key]),
      '\n  Apple',
      JSON.stringify(current[key]),
    )
    process.exitCode = 1
  }
  console.log(framework, Object.keys(current).length - 1, 'symbols checked')
}
