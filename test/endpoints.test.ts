import { generateKeyPairSync } from 'node:crypto'
import { runInNewContext } from 'node:vm'

import { afterEach, describe, expect, it, vi } from 'vitest'

import { Service as API, ServiceEnvironment } from '../packages/tools/src/api'
import { Service as Retention } from '../packages/tools/src/retention'
import api from './schemas/appstoreserverapi.json'
import retention from './schemas/retentionmessaging.json'

const pem = generateKeyPairSync('ec', { namedCurve: 'P-256' })
  .privateKey.export({ type: 'pkcs8', format: 'pem' })
  .toString()
const credentials = [pem, 'key-id', 'issuer-id', 'com.example'] as const
const clients = [
  { schema: api, service: new API(...credentials) },
  { schema: retention, service: new Retention(...credentials) },
]

const methodNames: Record<string, string> = {
  'Request a Test Notification': 'requestTestNotification',
  'Look Up Order ID': 'lookUpOrderId',
}

function methodName(title: string) {
  const name = title.replace(' URL', ' Url').replace(/ (\w)/g, (_, letter) => letter.toUpperCase())
  return methodNames[title] ?? name[0].toLowerCase() + name.slice(1)
}

afterEach(() => vi.unstubAllGlobals())

describe('Apple endpoints', () => {
  for (const { schema, service } of clients) {
    for (const [title, endpoint] of Object.entries(schema)) {
      if (typeof endpoint === 'string' || !('route' in endpoint)) continue

      it(title, async () => {
        const [method, route] = endpoint.route.split(' ')
        const args: unknown[] = []
        const path = route.replace(/\{(\w+)\}/g, (_, id) => {
          args.push(`${id}/+`)
          return `${id}%2F%2B`
        })
        const payload =
          'body' in endpoint
            ? endpoint.body === 'binary'
              ? new Uint8Array([0x89, 0x50, 0x4e, 0x47])
              : { requestIdentifier: 'request-1' }
            : undefined
        if (payload) args.push(payload)
        const query = new URLSearchParams()
        if ('query' in endpoint) {
          const values: Record<string, unknown> = {}
          for (const field of Object.keys(endpoint.query)) {
            const key = field.replace(/\?$/, '')
            const value = key === 'status' ? [1, 2] : key === 'imageSize' ? 'FULL_SIZE' : 'x+y'
            values[key] = value
            for (const item of [value].flat()) query.append(key, String(item))
          }
          args.push(Object.keys(values).length === 1 ? Object.values(values)[0] : values)
        }

        const empty = endpoint.response === 'void'
        const fetch = vi
          .fn()
          .mockResolvedValue(
            new Response(empty ? null : '{"ok":true}', { status: endpoint.status }),
          )
        vi.stubGlobal('fetch', fetch)
        const production = !endpoint.hosts.includes('https://api.storekit-sandbox.apple.com/')
        const client = production ? new API(...credentials, ServiceEnvironment.Production) : service
        const call = Reflect.get(client, methodName(title))
        expect(call).toBeTypeOf('function')
        const result = await Reflect.apply(call, client, args)
        expect(result).toEqual(empty ? undefined : { ok: true })
        expect(fetch).toHaveBeenCalledTimes(1)
        const [url, init] = fetch.mock.calls[0]
        const host = production
          ? 'https://api.storekit.apple.com/'
          : 'https://api.storekit-sandbox.apple.com/'
        expect(endpoint.hosts).toContain(host)
        const search = query.size ? `?${query}` : ''
        expect(url).toBe(`${host}${path}${search}`)
        expect(init.method).toBe(method)
        expect(init.body).toEqual(payload instanceof Uint8Array ? payload : JSON.stringify(payload))
        if ('mime' in endpoint) expect(init.headers['Content-Type']).toBe(endpoint.mime)
      })
    }
  }

  it('blocks order lookup in the sandbox', async () => {
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)
    await expect(new API(...credentials).lookUpOrderId('order')).rejects.toThrow('production')
    expect(fetch).not.toHaveBeenCalled()
  })

  it('uploads image bytes from another realm', async () => {
    const fetch = vi.fn().mockResolvedValue(new Response(null))
    vi.stubGlobal('fetch', fetch)
    const image = runInNewContext('new Uint8Array([137, 80])')
    await new Retention(...credentials).uploadImage('image', image)
    const [, init] = fetch.mock.calls[0]
    expect(init.headers['Content-Type']).toBe('image/png')
    expect([...init.body]).toEqual([137, 80])
  })

  it('rejects image data that is not a byte array', async () => {
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)
    const image = new ArrayBuffer(2) as unknown as Uint8Array
    await expect(new Retention(...credentials).uploadImage('image', image)).rejects.toThrow(
      TypeError,
    )
    expect(fetch).not.toHaveBeenCalled()
  })

  it('blocks performance tests in production', async () => {
    const service = new Retention(...credentials, ServiceEnvironment.Production)
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)
    await expect(service.initiatePerformanceTest({ originalTransactionId: '1' })).rejects.toThrow(
      'sandbox',
    )
    await expect(service.getPerformanceTestResults('id')).rejects.toThrow('sandbox')
    expect(fetch).not.toHaveBeenCalled()
  })
})
