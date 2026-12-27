/**
 * The UNIX time, in milliseconds, that the App Store refunded the transaction or revoked it from Family Sharing.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/revocationdate
 * @version 2.0+ (Notifications), 1.0+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/revocationdate
 */
export type revocationDate = number

/**
 * The reason for a refund or revocation.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/revocationreason
 * @version 2.0+ (Notifications), 1.0+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/revocationreason
 */
export enum revocationReason {
  /**
   * The App Store refunded the transaction on behalf of the customer for other reasons, for example,
   * an accidental purchase.
   */
  CUSTOMER_CANCELLED = 0,

  /**
   * The App Store refunded the transaction on behalf of the customer due to an actual or perceived issue
   * within your app.
   */
  APP_ISSUE = 1,

  /**
   * The customer upgraded to a subscription bundle.
   *
   * @link https://developer.apple.com/documentation/appstoreservernotifications/revocationreason
   * @version 2.26+
   * @since 2026-12-16
   */
  BUNDLE_UPGRADE = 2,
}

/**
 * The type of refund or revocation.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/revocationtype
 * @version 2.20+ (Notifications), 1.19+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/revocationtype
 */
export enum revocationType {
  /**
   * The App Store refunded the full amount of the transaction.
   */
  REFUND_FULL = 'REFUND_FULL',

  /**
   * The App Store refunded a prorated amount of the transaction.
   */
  REFUND_PRORATED = 'REFUND_PRORATED',

  /**
   * The transaction was revoked from Family Sharing.
   */
  FAMILY_REVOKE = 'FAMILY_REVOKE',

  /**
   * The customer lost access to an assigned subscription.
   *
   * @link https://developer.apple.com/documentation/appstoreservernotifications/revocationtype
   * @since 2026-09-28
   */
  ASSIGNMENT_REVOKE = 'ASSIGNMENT_REVOKE',
}

/**
 * The percentage, in milliunits, of the transaction that the App Store refunded or revoked.
 * The value ranges from 0 to 100000 (100000 means 100%).
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/revocationpercentage
 * @version 2.20+ (Notifications), 1.19+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/revocationpercentage
 */
export type revocationPercentage = number
