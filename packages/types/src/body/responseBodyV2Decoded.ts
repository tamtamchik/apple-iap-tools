import type { appData } from './appData'
import type { data } from './data'
import type { externalPurchaseToken } from './externalPurchaseToken'
import type { notificationType } from './notificationType'
import type { subtype } from './subtype'
import type { summary } from './summary'
import type { unclaimInfo } from './unclaimInfo'

/**
 * A decoded payload containing the version 2 notification data.
 *
 * Exactly one of {@link data}, {@link summary}, {@link externalPurchaseToken},
 * {@link appData}, or {@link unclaimInfo} is present in a notification.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/responsebodyv2decodedpayload
 * @version 2.0+
 */
interface responseBodyV2DecodedGeneric {
  notificationType?: notificationType

  subtype?: subtype

  /**
   * A string that indicates the notification’s App Store Server Notifications version number.
   *
   * @link https://developer.apple.com/documentation/appstoreservernotifications/version
   * @version 2.5+
   */
  version?: string

  /**
   * The UNIX time, in milliseconds, that the App Store signed the JSON Web Signature data.
   *
   * @link https://developer.apple.com/documentation/appstoreservernotifications/signeddate
   * @version 2.0+
   */
  signedDate?: number

  /**
   * A unique identifier for the notification.
   *
   * @link https://developer.apple.com/documentation/appstoreservernotifications/notificationuuid
   * @version 2.0+
   */
  notificationUUID?: string
}

export interface responseBodyV2DecodedData extends responseBodyV2DecodedGeneric {
  unclaimInfo?: never
  summary?: never
  externalPurchaseToken?: never
  appData?: never
  data: data
}

export interface responseBodyV2DecodedSummary extends responseBodyV2DecodedGeneric {
  unclaimInfo?: never
  data?: never
  externalPurchaseToken?: never
  appData?: never
  summary: summary
}

export interface responseBodyV2DecodedExternalPurchaseToken extends responseBodyV2DecodedGeneric {
  unclaimInfo?: never
  data?: never
  summary?: never
  appData?: never
  externalPurchaseToken: externalPurchaseToken
}

export interface responseBodyV2DecodedAppData extends responseBodyV2DecodedGeneric {
  unclaimInfo?: never
  data?: never
  summary?: never
  externalPurchaseToken?: never
  appData: appData
}

/**
 * Apple released one or more seat claims.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/unclaiminfo
 * @version 2.23+
 */
export interface responseBodyV2DecodedUnclaimInfo extends responseBodyV2DecodedGeneric {
  notificationType?: notificationType.UNCLAIM_SEATS
  data?: never
  summary?: never
  appData?: never
  externalPurchaseToken?: never
  unclaimInfo: unclaimInfo
}

/**
 * One of the five payloads of a V2 notification.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/responsebodyv2decodedpayload
 * @version 2.0+
 */
export type responseBodyV2Decoded =
  | responseBodyV2DecodedUnclaimInfo
  | responseBodyV2DecodedSummary
  | responseBodyV2DecodedData
  | responseBodyV2DecodedExternalPurchaseToken
  | responseBodyV2DecodedAppData
