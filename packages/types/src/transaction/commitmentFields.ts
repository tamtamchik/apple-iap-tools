import type { billingPlanType } from './commitment'
import type { autoRenewStatus } from './subscriptionRenewalAndExpiration'

/**
 * The current period in the commitment, from 1 through 12.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/billingperiodnumber
 * @version 2.21+ (Notifications), 1.21+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/billingperiodnumber
 */
export type billingPeriodNumber = number

/**
 * The total number of periods in this commitment.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/totalbillingperiods
 * @version 2.21+ (Notifications), 1.21+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/totalbillingperiods
 */
export type totalBillingPeriods = number

/**
 * The product that will renew at the end of the commitment.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/commitmentautorenewproductid
 * @version 2.21+ (Notifications), 1.21+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/commitmentautorenewproductid
 */
export type commitmentAutoRenewProductId = string

/**
 * The next renewal time of the commitment in milliseconds since the Unix epoch.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/commitmentrenewaldate
 * @version 2.21+ (Notifications), 1.21+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/commitmentrenewaldate
 */
export type commitmentRenewalDate = number

/**
 * The end of the commitment in milliseconds since the Unix epoch.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/commitmentexpiresdate
 * @version 2.21+ (Notifications), 1.21+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/commitmentexpiresdate
 */
export type commitmentExpiresDate = number

/**
 * The price of the next commitment in milliunits.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/commitmentrenewalprice
 * @version 2.21+ (Notifications), 1.21+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/commitmentrenewalprice
 */
export type commitmentRenewalPrice = number

/**
 * The price of the current commitment in milliunits.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/commitmentprice
 * @version 2.21+ (Notifications), 1.21+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/commitmentprice
 */
export type commitmentPrice = number

/**
 * The payment schedule for the next renewal.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/renewalbillingplantype
 * @version 2.21+ (Notifications), 1.21+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/renewalbillingplantype
 */
export type renewalBillingPlanType = billingPlanType

/**
 * The payment schedule for the next commitment.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/commitmentrenewalbillingplantype
 * @version 2.21+ (Notifications), 1.21+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/commitmentrenewalbillingplantype
 */
export type commitmentRenewalBillingPlanType = billingPlanType

/**
 * Whether the commitment renews automatically.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/commitmentautorenewstatus
 * @version 2.21+ (Notifications), 1.21+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/commitmentautorenewstatus
 */
export type commitmentAutoRenewStatus = autoRenewStatus
