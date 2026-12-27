/**
 * The identifier that contains the offer code or the promotional offer identifier.
 *
 * The offerIdentifier applies to every {@link offerType} except an introductory offer (1).
 *
 * The offerIdentifier provides details about the subscription offer in effect for the transaction.
 * Its value is either the offer code or the promotional offer.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/offeridentifier
 * @version 2.0+ (Notifications), 1.0+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/offeridentifier
 */
export type offerIdentifier = string

/**
 * The type of subscription offer.
 *
 * All offer types except the introductory offer have an offerIdentifier.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/offertype
 * @version 2.0+ (Notifications), 1.0+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/offertype
 */
export enum offerType {
  /**
   * An introductory offer.
   */
  INTRODUCTORY = 1,

  /**
   * A promotional offer.
   */
  PROMOTIONAL = 2,

  /**
   * An offer with a subscription offer code.
   */
  SUBSCRIPTION_OFFER_CODE = 3,

  /**
   * A win-back offer.
   * @since 2024-07-08
   */
  WIN_BACK = 4,

  /**
   * The customer accepted a retention offer.
   *
   * @link https://developer.apple.com/documentation/appstoreservernotifications/offertype
   * @since 2026-11-04
   */
  RETENTION = 5,
}

/**
 * The payment mode you configure for the subscription offer.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/offerdiscounttype
 * @version 2.9+ (Notifications), 1.10+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/offerdiscounttype
 */
export enum offerDiscountType {
  /**
   * A payment mode of a product discount that indicates a free trial.
   */
  FREE_TRIAL = 'FREE_TRIAL',

  /**
   * A payment mode of a product discount that customers pay over a single or multiple billing periods.
   */
  PAY_AS_YOU_GO = 'PAY_AS_YOU_GO',

  /**
   * A payment mode of a product discount that customers pay up front.
   */
  PAY_UP_FRONT = 'PAY_UP_FRONT',

  /**
   * A discount for a consumable, non-consumable, or non-renewing subscription (In-App Purchase offer codes).
   * @since 2025-10-29
   */
  ONE_TIME = 'ONE_TIME',
}

/**
 * The duration of the offer, in ISO 8601 duration format (for example, `P1M` for one month).
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/offerperiod
 * @version 2.15+ (Notifications), 1.15+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/offerperiod
 */
export type offerPeriod = string

/**
 * An array of win-back offer identifiers that a customer is eligible to redeem.
 * The array sorts the identifiers in order of the best offers first.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/eligiblewinbackofferids
 * @version 2.13+ (Notifications), 1.13+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/eligiblewinbackofferids
 */
export type eligibleWinBackOfferIds = string[]
