/**
 * Configure messages and verify real-time requests.
 *
 * @module Retention Messaging
 */

import { verifySignedPayload } from '@tamtamchik/app-store-server-core'
import type { RetentionMessaging } from '@tamtamchik/app-store-server-types'

export {
  InvalidAuthorizationError,
  ServerAPIError,
  ServiceEnvironment,
} from '@tamtamchik/app-store-server-core'
export { RetentionMessaging as Models } from '@tamtamchik/app-store-server-types'

export { Service } from './Service'

/**
 * Verify the signed request before you select a retention message.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/realtimerequestbody
 * @version 1.0+
 */
export async function decode(
  request: RetentionMessaging.RealtimeRequestBody,
  rootCA?: string,
): Promise<RetentionMessaging.DecodedRealtimeRequestBody> {
  const payload = await verifySignedPayload<RetentionMessaging.DecodedRealtimeRequestBody>(
    request.signedPayload,
    rootCA,
  )
  if (
    !payload ||
    typeof payload.originalTransactionId !== 'string' ||
    typeof payload.productId !== 'string' ||
    typeof payload.userLocale !== 'string' ||
    typeof payload.requestIdentifier !== 'string' ||
    !Number.isSafeInteger(payload.appAppleId) ||
    !Number.isSafeInteger(payload.signedDate) ||
    (payload.environment !== 'Sandbox' && payload.environment !== 'Production')
  ) {
    throw new TypeError('Invalid retention request.')
  }
  return payload
}
