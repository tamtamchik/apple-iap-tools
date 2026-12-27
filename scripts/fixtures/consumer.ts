import type { ServerNotificationResponseBody } from '@tamtamchik/app-store-server-tools'
import type { Body, Requests } from '@tamtamchik/app-store-server-types'
import {
  type RetentionMessaging,
  type ServerAPI,
  ServerNotificationsV2 as SNS,
} from '@tamtamchik/apple-iap-tools'

declare function expectType<T>(value: T): void

declare const v1: ServerNotificationResponseBody
expectType<string>(v1.notification_type)

declare const result: SNS.DecodeResult
if (SNS.isUnclaimInfoNotification(result)) {
  expectType<string[] | undefined>(result.body.unclaimInfo.unclaimSeatIds)
}
expectType<Body.jwsTransactionDecodedPayload>({
  bundleProductId: 'bundle',
  multiSeatInfo: { priceTiers: [{ price: 99, quantity: 3 }] },
  advancedCommerceInfo: { items: [{ SKU: 'sku' }] },
})
const claim: Requests.ClaimSeatRequest = { requestIdentifier: 'request' }
declare const client: ServerAPI.Service
expectType<Promise<Requests.ClaimSeatResponse>>(client.claimSeat('id', claim))
expectType<RetentionMessaging.Models.RealtimeResponseBody>({
  message: { messageIdentifier: 'id' },
})
// @ts-expect-error Apple accepts only one message variant.
expectType<RetentionMessaging.Models.RealtimeResponseBody>({
  message: { messageIdentifier: 'id' },
  alternateProduct: { messageIdentifier: 'm', productId: 'other' },
})
