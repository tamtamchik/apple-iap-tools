import * as jose from 'jose'

import { InvalidAuthorizationError, ServerAPIError, type ServerAPIErrorResponse } from './errors'

type QueryValue = string | number | boolean | string[] | undefined

/**
 * Serializes query parameters. Arrays become repeated keys
 * (e.g. `productId=a&productId=b`), as the App Store Server API expects.
 */
export function buildQuery(params: Record<string, QueryValue>): string {
  const query = new URLSearchParams()

  for (const [name, value] of Object.entries(params)) {
    if (value === undefined) continue

    const values = Array.isArray(value) ? value : [value]
    for (const v of values) {
      query.append(name, String(v))
    }
  }

  const result = query.toString()
  return result ? `?${result}` : ''
}

export enum ServiceEnvironment {
  Sandbox = 'Sandbox',
  Production = 'Production',
}

export abstract class AppleClient {
  private readonly alg = 'ES256'
  private readonly typ = 'JWT'
  private readonly aud = 'appstoreconnect-v1'
  // https://developer.apple.com/documentation/appstoreserverapi/generating-json-web-tokens-for-api-requests
  private readonly exp = '1h'

  private readonly key: Promise<CryptoKey>
  private readonly endpoint: string

  private cachedToken?: string
  private cachedTokenExpire: Date = new Date(0)

  constructor(
    key: string,
    private readonly kid: string,
    private readonly iss: string,
    private readonly bid: string,
    protected readonly environment: ServiceEnvironment = ServiceEnvironment.Sandbox,
  ) {
    this.key = jose.importPKCS8(key, this.alg)
    // Handle a rejected key promise now. The first request will still report the error.
    this.key.catch(() => undefined)

    // https://developer.apple.com/documentation/appstoreserverapi
    this.endpoint =
      environment === ServiceEnvironment.Sandbox
        ? 'https://api.storekit-sandbox.apple.com/'
        : 'https://api.storekit.apple.com/'
  }

  private async generateToken(): Promise<string> {
    const key = await this.key
    return new jose.SignJWT({ bid: this.bid })
      .setProtectedHeader({ alg: this.alg, typ: this.typ, kid: this.kid })
      .setIssuer(this.iss)
      .setAudience(this.aud)
      .setIssuedAt()
      .setExpirationTime(this.exp)
      .sign(key)
  }

  private async getHeaders(contentType: string): Promise<HeadersInit> {
    if (Date.now() > this.cachedTokenExpire.getTime() || !this.cachedToken) {
      this.cachedToken = await this.generateToken()
      this.cachedTokenExpire = new Date(Date.now() + 1000 * 60 * 55) // Refresh five minutes before expiry.
    }

    return {
      Authorization: `Bearer ${this.cachedToken}`,
      'Content-Type': contentType,
    }
  }

  protected async request<T>(
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    path: string,
    data?: unknown,
    response: 'json' | 'empty' = 'json',
  ): Promise<T> {
    const binary = ArrayBuffer.isView(data)
    const headers = await this.getHeaders(binary ? 'image/png' : 'application/json')
    const body = binary ? (data as Uint8Array<ArrayBuffer>) : JSON.stringify(data)
    const result = await fetch(this.endpoint + path, { method, body, headers })
    if (result.ok) {
      if (response === 'empty') {
        // Apple accepted the request. A connection error here does not change the result.
        await result.body?.cancel().catch(() => undefined)
        return undefined as T
      }
      return (await result.json()) as T
    }

    // https://developer.apple.com/documentation/appstoreserverapi/error-codes
    if (result.status === 401) {
      this.cachedToken = undefined
      throw new InvalidAuthorizationError()
    }

    // A proxy can return an HTML error page instead of an Apple error.
    const error = await this.parseErrorResponse(result)
    if (error) {
      throw new ServerAPIError(result.status, error, result.headers)
    }

    throw new Error(`Unexpected response from App Store: ${result.statusText} (${result.status})`)
  }

  private async parseErrorResponse(result: Response): Promise<ServerAPIErrorResponse | undefined> {
    try {
      const parsed: unknown = await result.json()
      if (
        parsed &&
        typeof parsed === 'object' &&
        !Array.isArray(parsed) &&
        typeof (parsed as ServerAPIErrorResponse).errorCode === 'number' &&
        typeof (parsed as ServerAPIErrorResponse).errorMessage === 'string'
      ) {
        return parsed as ServerAPIErrorResponse
      }
    } catch {
      // Body is empty or not JSON.
    }

    return undefined
  }
}

export function pathSegment(id: string): string {
  if (!id || id === '.' || id === '..') throw new TypeError('Expected a nonempty identifier.')
  return encodeURIComponent(id)
}
