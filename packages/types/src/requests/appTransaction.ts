import type * as Body from '../body'
import type * as Transaction from '../transaction'

/**
 * Verify the signed app transaction to read the download details.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/apptransactioninforesponse
 * @version 1.17+
 */
export interface AppTransactionInfoResponse {
  signedAppTransactionInfo?: Body.JWSAppTransaction
}

/**
 * The verified details of the app download. The receipt type identifies the environment.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/jwsapptransactiondecodedpayload
 * @version 1.17+
 */
export interface JWSAppTransactionDecodedPayload {
  appAppleId?: Body.appAppleId
  appTransactionId?: Transaction.appTransactionId
  bundleId?: Transaction.bundleId
  originalApplicationVersion?: originalApplicationVersion
  originalPlatform?: originalPlatform
  originalPurchaseDate?: Transaction.originalPurchaseDate
  preorderDate?: preorderDate
  receiptCreationDate?: receiptCreationDate
  receiptType?: Body.environment
  storeType?: storeType
}

/**
 * The app version that the customer first acquired.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/originalapplicationversion
 * @version 1.17+
 */
export type originalApplicationVersion = string

/**
 * The platform where the customer first acquired the app.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/originalplatform
 * @version 1.17+
 */
export enum originalPlatform {
  macOS = 'macOS',
  iOS = 'iOS',
  tvOS = 'tvOS',
  visionOS = 'visionOS',
}

/**
 * The time of the preorder, in milliseconds since the Unix epoch.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/preorderdate
 * @version 1.17+
 */
export type preorderDate = number

/**
 * The time Apple created the receipt, in milliseconds since the Unix epoch.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/receiptcreationdate
 * @version 1.17+
 */
export type receiptCreationDate = number

/**
 * The store that processed the app download.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/storetype
 * @version 1.22+
 */
export enum storeType {
  CONSUMER = 'CONSUMER',
}
