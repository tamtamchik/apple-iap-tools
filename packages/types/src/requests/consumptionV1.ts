import type * as Transaction from '../transaction'
import type { customerConsented, sampleContentProvided } from './consumption'

/**
 * The original request format for consumable purchases.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/consumptionrequestv1
 * @version 1.0+
 */
export interface ConsumptionRequestV1 {
  accountTenure: accountTenure
  appAccountToken: Transaction.appAccountToken
  consumptionStatus: consumptionStatus
  customerConsented: customerConsented
  deliveryStatus: deliveryStatusV1
  lifetimeDollarsPurchased: lifetimeDollarsPurchased
  lifetimeDollarsRefunded: lifetimeDollarsRefunded
  platform: platform
  playTime: playTime
  refundPreference?: refundPreferenceV1
  sampleContentProvided: sampleContentProvided
  userStatus: userStatus
}

/**
 * How long the customer has had an account in your app.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/accounttenure
 * @version 1.0+
 */
export enum accountTenure {
  UNDECLARED = 0,
  DAYS_0_3 = 1,
  DAYS_3_10 = 2,
  DAYS_10_30 = 3,
  DAYS_30_90 = 4,
  DAYS_90_180 = 5,
  DAYS_180_365 = 6,
  OVER_365_DAYS = 7,
}

/**
 * How much of the consumable purchase the customer used.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/consumptionstatus
 * @version 1.0+
 */
export enum consumptionStatus {
  UNDECLARED = 0,
  NOT_CONSUMED = 1,
  PARTIALLY_CONSUMED = 2,
  FULLY_CONSUMED = 3,
}

/**
 * The numeric delivery result for the original consumption endpoint.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/deliverystatusv1
 * @version 1.0+
 */
export enum deliveryStatusV1 {
  DELIVERED = 0,
  QUALITY_ISSUE = 1,
  WRONG_ITEM = 2,
  SERVER_OUTAGE = 3,
  CURRENCY_CHANGE = 4,
  OTHER = 5,
}

/**
 * The range of the total amount that the customer spent in the app, in US dollars.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/lifetimedollarspurchased
 * @version 1.0+
 */
export enum lifetimeDollarsPurchased {
  UNDECLARED = 0,
  ZERO = 1,
  UNDER_50 = 2,
  USD_50_99 = 3,
  USD_100_499 = 4,
  USD_500_999 = 5,
  USD_1000_1999 = 6,
  USD_2000_PLUS = 7,
}

/**
 * The range of the total amount that the customer received in refunds, in US dollars.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/lifetimedollarsrefunded
 * @version 1.0+
 */
export enum lifetimeDollarsRefunded {
  UNDECLARED = 0,
  ZERO = 1,
  UNDER_50 = 2,
  USD_50_99 = 3,
  USD_100_499 = 4,
  USD_500_999 = 5,
  USD_1000_1999 = 6,
  USD_2000_PLUS = 7,
}

/**
 * The platform where the customer used the product.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/platform
 * @version 1.0+
 */
export enum platform {
  UNDECLARED = 0,
  APPLE = 1,
  NON_APPLE = 2,
}

/**
 * The time the customer spent in the app.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/playtime
 * @version 1.0+
 */
export enum playTime {
  UNDECLARED = 0,
  MINUTES_0_5 = 1,
  MINUTES_5_60 = 2,
  HOURS_1_6 = 3,
  HOURS_6_24 = 4,
  DAYS_1_4 = 5,
  DAYS_4_16 = 6,
  OVER_16_DAYS = 7,
}

/**
 * Your refund recommendation for the original consumption endpoint.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/refundpreferencev1
 * @version 1.11+
 */
export enum refundPreferenceV1 {
  UNDECLARED = 0,
  GRANT = 1,
  DECLINE = 2,
  NO_PREFERENCE = 3,
}

/**
 * The state of the customer’s account in your app.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/userstatus
 * @version 1.0+
 */
export enum userStatus {
  UNDECLARED = 0,
  ACTIVE = 1,
  SUSPENDED = 2,
  TERMINATED = 3,
  LIMITED_ACCESS = 4,
}
