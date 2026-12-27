/**
 * The purchase date of the transaction associated with the original transaction identifier.
 *
 * The original purchase date is in UNIX time, in milliseconds.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/originalpurchasedate
 * @version 2.0+ (Notifications), 1.0+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/originalpurchasedate
 */
export type originalPurchaseDate = number

/**
 * The time that the App Store charged the user’s account for a purchase, a restored product, a subscription, or
 * a subscription renewal after a lapse.
 *
 * The purchase date is in UNIX time, in milliseconds.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/purchasedate
 * @version 2.0+ (Notifications), 1.0+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/purchasedate
 */
export type purchaseDate = number

/**
 * Don't use the `recentSubscriptionStartDate` date to calculate days of paid service.
 *
 * The earliest start date of a subscription in a series of auto-renewable subscription purchases that ignores
 * all lapses of paid service shorter than 60 days.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/recentsubscriptionstartdate
 * @version 2.5+ (Notifications), 1.5+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/recentsubscriptionstartdate
 */
export type recentSubscriptionStartDate = number
