/**
 * A Boolean value that indicates whether the App Store is attempting to automatically renew a subscription that
 * expired due to a billing issue.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/isinbillingretryperiod
 * @version 2.0+ (Notifications), 1.0+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/isinbillingretryperiod
 */
export type isInBillingRetryPeriod = boolean

/**
 * The time when the billing grace period for a subscription renewal expires.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/graceperiodexpiresdate
 * @version 2.0+ (Notifications), 1.0+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/graceperiodexpiresdate
 */
export type gracePeriodExpiresDate = number
