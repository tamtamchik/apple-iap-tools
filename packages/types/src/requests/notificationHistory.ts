import type * as Body from '../body'
import type * as Transaction from '../transaction'
import type { SendAttemptItem } from './testNotification'
import type { hasMore } from './transactions'

/**
 * Specify the time range in milliseconds since the Unix epoch. Use either a notification filter or a transaction filter.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/notificationhistoryrequest
 * @version 1.5+
 */
export interface NotificationHistoryRequest {
  startDate: startDate
  endDate: endDate
  notificationType?: Body.notificationType
  notificationSubtype?: notificationSubtype
  onlyFailures?: onlyFailures
  transactionId?: Transaction.transactionId
  /** @deprecated Apple no longer uses this field. */
  originalTransactionId?: string
}

/**
 * A page of past notifications. Use paginationToken if hasMore is true.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/notificationhistoryresponse
 * @version 1.5+
 */
export interface NotificationHistoryResponse {
  notificationHistory?: notificationHistoryResponseItem[]
  hasMore?: hasMore
  paginationToken?: paginationToken
}

/**
 * The signed notification and the delivery attempts that Apple recorded.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/notificationhistoryresponseitem
 * @version 1.5+
 */
export interface notificationHistoryResponseItem {
  sendAttempts?: SendAttemptItem[]
  signedPayload?: Body.signedPayload
  /** @deprecated Apple no longer uses this field. */
  firstSendAttemptResult?: string
}

/**
 * Set this flag to request only notifications that Apple could not deliver.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/onlyfailures
 * @version 1.8+
 */
export type onlyFailures = boolean

/**
 * Send this token with the next request and keep the same filters.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/paginationtoken
 * @version 1.5+
 */
export type paginationToken = string

/**
 * The start of the requested interval in milliseconds since the Unix epoch.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/startdate
 * @version 1.5+
 */
export type startDate = number

/**
 * The end of the requested interval in milliseconds since the Unix epoch.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/enddate
 * @version 1.5+
 */
export type endDate = number

/**
 * The subtype of the V2 notification to select.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/notificationsubtype
 * @version 1.5+
 */
export type notificationSubtype = Body.subtype
