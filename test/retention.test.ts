import { beforeAll, describe, expect, it } from 'vitest'

import { decode, type Models } from '@tamtamchik/app-store-retention-messaging'
import { CertificateVerificationError } from '@tamtamchik/app-store-server-core'

import { createTestCertChain, type TestCertChain } from './certChain'

describe('retention messaging', () => {
  let chain: TestCertChain
  beforeAll(async () => {
    chain = await createTestCertChain()
  })

  const request: Models.DecodedRealtimeRequestBody = {
    originalTransactionId: 'original-1',
    productId: 'monthly',
    appAppleId: 123,
    environment: 'Sandbox',
    requestIdentifier: '8d110166-abcd-40c8-a877-a1e3cbc37910',
    userLocale: 'en-US',
    signedDate: 1700000000000,
  }

  it('verifies a real-time request with the configured root', async () => {
    const signedPayload = await chain.sign(request)
    await expect(decode({ signedPayload }, chain.rootFingerprint)).resolves.toEqual(request)
    await expect(decode({ signedPayload })).rejects.toBeInstanceOf(CertificateVerificationError)
  })

  it('accepts a production request', async () => {
    const production = { ...request, environment: 'Production' }
    const signedPayload = await chain.sign(production)
    await expect(decode({ signedPayload }, chain.rootFingerprint)).resolves.toEqual(production)
  })

  it('rejects an unknown environment in a signed request', async () => {
    const signedPayload = await chain.sign({ ...request, environment: 'Unknown' })
    await expect(decode({ signedPayload }, chain.rootFingerprint)).rejects.toThrow(TypeError)
  })

  it('rejects a signature on a different payload', async () => {
    const token = (await chain.sign(request)).split('.')
    token[1] = Buffer.from(JSON.stringify({ ...request, appAppleId: 321 })).toString('base64url')
    await expect(
      decode({ signedPayload: token.join('.') }, chain.rootFingerprint),
    ).rejects.toBeInstanceOf(CertificateVerificationError)
  })

  it('rejects signed data that does not contain a retention request', async () => {
    const signedPayload = await chain.sign({ transactionId: 'tx-1' })
    await expect(decode({ signedPayload }, chain.rootFingerprint)).rejects.toThrow(
      'retention request',
    )
  })
})
