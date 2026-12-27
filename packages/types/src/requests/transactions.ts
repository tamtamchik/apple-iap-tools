import type * as Body from '../body'
import type * as Transaction from '../transaction'

/**
 * The app account token to associate with the purchase.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/updateappaccounttokenrequest
 * @version 1.16+
 */
export interface UpdateAppAccountTokenRequest {
  appAccountToken: Transaction.appAccountToken
}

/**
 * The signed transactions from the original refund endpoint.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/refundlookupresponse
 * @version 1.1+
 * @deprecated Apple deprecated this type in 1.6.
 */
export interface RefundLookupResponse {
  /** @deprecated Apple no longer uses this field. */
  signedTransactions?: Body.JWSTransaction[]
}

/**
 * A transaction identifier, original transaction identifier or app transaction identifier.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/anytransactionid
 * @version 1.0+
 */
export type anyTransactionId = string

/**
 * True if the endpoint has another page of results.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/hasmore
 * @version 1.0+
 */
export type hasMore = boolean

/**
 * The order identifier from the customer’s receipt.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/orderid
 * @version 1.1+
 */
export type orderId = string

/**
 * Send this token to request the next page of transactions or refunds.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/revision
 * @version 1.0+
 */
export type revision = string

/**
 * The time of the delivery attempt in milliseconds since the Unix epoch.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/attemptdate
 * @version 1.8+
 */
export type attemptDate = number

/**
 * Use this token to check delivery of the TEST notification.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/testnotificationtoken
 * @version 1.5+
 */
export type testNotificationToken = string
