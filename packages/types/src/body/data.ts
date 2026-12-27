import type { status } from './status'

/**
 * The server environment, either sandbox or production.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/environment
 * @version 2.0+ (Notifications), 1.0+ (Server API), 1.1+ (Retention Messaging)
 * @link https://developer.apple.com/documentation/appstoreserverapi/environment
 * @link https://developer.apple.com/documentation/retentionmessaging/environment
 */
export type environment = 'Sandbox' | 'Production'

/**
 * The reason the customer requested a refund.
 *
 * Appears only for {@link notificationType.CONSUMPTION_REQUEST} notifications.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/consumptionrequestreason
 * @version 2.11+
 */
export enum consumptionRequestReason {
  /**
   * The customer didn't intend to make the in-app purchase.
   */
  UNINTENDED_PURCHASE = 'UNINTENDED_PURCHASE',

  /**
   * The customer had issues with receiving or using the in-app purchase.
   */
  FULFILLMENT_ISSUE = 'FULFILLMENT_ISSUE',

  /**
   * The customer wasn't satisfied with the in-app purchase.
   */
  UNSATISFIED_WITH_PURCHASE = 'UNSATISFIED_WITH_PURCHASE',

  /**
   * The customer requested the refund for a legal reason.
   */
  LEGAL = 'LEGAL',

  /**
   * The customer requested the refund for other reasons.
   */
  OTHER = 'OTHER',
}

/**
 * The app metadata and the signed renewal and transaction information.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/data
 * @version 2.0+
 */
export interface data {
  /**
   * The unique identifier of the app that the notification applies to.
   * This property is available for apps that users download from the App Store.
   * It isn't present in the sandbox environment.
   *
   * @link https://developer.apple.com/documentation/appstoreservernotifications/appappleid
   * @version 2.0+
   */
  appAppleId?: number

  /**
   * The bundle identifier of the app.
   *
   * @link https://developer.apple.com/documentation/appstoreservernotifications/bundleid
   * @version 2.0+
   */
  bundleId?: string

  /**
   * The version of the build that identifies an iteration of the bundle.
   *
   * @link https://developer.apple.com/documentation/appstoreservernotifications/bundleversion
   * @version 2.0+
   */
  bundleVersion?: string

  /**
   * The reason the customer requested a refund.
   * Appears only for {@link notificationType.CONSUMPTION_REQUEST} notifications.
   *
   * @link https://developer.apple.com/documentation/appstoreservernotifications/consumptionrequestreason
   * @version 2.11+
   */
  consumptionRequestReason?: consumptionRequestReason

  environment?: environment

  /**
   * Subscription renewal information signed by the App Store, in JSON Web Signature (JWS) format.
   *
   * @link https://developer.apple.com/documentation/appstoreservernotifications/jwsrenewalinfo
   * @version 2.0+
   */
  signedRenewalInfo?: string

  /**
   * Transaction information signed by the App Store, in JSON Web Signature (JWS) format.
   *
   * Conditionally present: notifications such as TEST and RENEWAL_EXTENSION carry
   * a data object without signed transaction information.
   *
   * @link https://developer.apple.com/documentation/appstoreservernotifications/jwstransaction
   * @version 2.0+
   */
  signedTransactionInfo?: string

  status?: status
}
