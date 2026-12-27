/**
 * The bundle identifier of an app.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/bundleid
 * @version 2.0+ (Notifications), 1.0+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/bundleid
 */
export type bundleId = string

/**
 * The product identifier of the in-app purchase.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/productid
 * @version 2.0+ (Notifications), 1.0+ (Server API), 1.0+ (Retention Messaging)
 * @link https://developer.apple.com/documentation/appstoreserverapi/productid
 * @link https://developer.apple.com/documentation/retentionmessaging/productid
 */
export type productId = string

/**
 * The identifier of the subscription group that the subscription belongs to.
 *
 * Auto-renewable subscriptions always belong to a subscription group. You create the subscription group identifiers
 * in App Store Connect before you create and add an auto-renewable subscription.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/subscriptiongroupidentifier
 * @version 2.0+ (Notifications), 1.0+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/subscriptiongroupidentifier
 */
export type subscriptionGroupIdentifier = string

/**
 * The product type of the in-app purchase.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/type
 * @version 2.0+ (Notifications), 1.0+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/type
 */
export enum productType {
  /**
   * An auto-renewable subscription.
   */
  AUTO_RENEWABLE_SUBSCRIPTION = 'Auto-Renewable Subscription',

  /**
   * A non-consumable in-app purchase.
   */
  NON_CONSUMABLE = 'Non-Consumable',

  /**
   * A consumable in-app purchase.
   */
  CONSUMABLE = 'Consumable',

  /**
   * A non-renewing subscription.
   */
  NON_RENEWING_SUBSCRIPTION = 'Non-Renewing Subscription',
}

/**
 * The number of consumable items or subscription seats that the customer bought.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/quantity
 * @version 2.0+ (Notifications), 1.0+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/quantity
 */
export type quantity = number
