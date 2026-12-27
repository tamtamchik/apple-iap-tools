import type * as Body from '../body'
import type * as Transaction from '../transaction'

/**
 * The number of extra days for the subscription, from 1 through 90.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/extendbydays
 * @version 1.1+
 */
export type extendByDays = number

/**
 * The reason for the change to the renewal date.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/extendreasoncode
 * @version 1.1+
 */
export enum extendReasonCode {
  UNDECLARED = 0,
  CUSTOMER_SATISFACTION = 1,
  OTHER = 2,
  SERVICE_ISSUE = 3,
}

/**
 * Extend the renewal date of one subscription by a specified number of days.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/extendrenewaldaterequest
 * @version 1.1+
 */
export interface ExtendRenewalDateRequest {
  extendByDays: extendByDays
  extendReasonCode: extendReasonCode
  requestIdentifier: Body.requestIdentifier
}

/**
 * The result of the extension request for one subscription.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/extendrenewaldateresponse
 * @version 1.1+
 */
export interface ExtendRenewalDateResponse {
  effectiveDate?: effectiveDate
  originalTransactionId?: Transaction.originalTransactionId
  success?: success
  webOrderLineItemId?: Transaction.webOrderLineItemId
}

/**
 * The time the extension takes effect, in milliseconds since the Unix epoch.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/effectivedate
 * @version 1.1+
 */
export type effectiveDate = number

/**
 * True if Apple extended the renewal date.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/success
 * @version 1.1+
 */
export type success = boolean

/**
 * Select the subscription product and optional storefronts for the extension.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/massextendrenewaldaterequest
 * @version 1.7+
 */
export interface MassExtendRenewalDateRequest {
  requestIdentifier: Body.requestIdentifier
  extendByDays: extendByDays
  extendReasonCode: extendReasonCode
  productId: Transaction.productId
  storefrontCountryCodes?: Body.storefrontCountryCodes
}

/**
 * Keep the request identifier to check the status of the extension.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/massextendrenewaldateresponse
 * @version 1.7+
 */
export interface MassExtendRenewalDateResponse {
  requestIdentifier?: Body.requestIdentifier
}

/**
 * The completion status and counts for the extension request.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/massextendrenewaldatestatusresponse
 * @version 1.7+
 */
export interface MassExtendRenewalDateStatusResponse {
  requestIdentifier?: Body.requestIdentifier
  complete?: complete
  completeDate?: completeDate
  failedCount?: Body.failedCount
  succeededCount?: Body.succeededCount
}

/**
 * True when Apple has processed the extension request.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/complete
 * @version 1.7+
 */
export type complete = boolean

/**
 * The time Apple completed the request, in milliseconds since the Unix epoch.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/completedate
 * @version 1.7+
 */
export type completeDate = number
