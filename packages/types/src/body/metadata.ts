import type { storefrontCountryCode } from './summary'

/**
 * The numeric App Store identifier of the app.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/appappleid
 * @version 2.0+ (Notifications), 1.0+ (Server API), 1.0+ (Retention Messaging)
 * @link https://developer.apple.com/documentation/appstoreserverapi/appappleid
 * @link https://developer.apple.com/documentation/retentionmessaging/appappleid
 */
export type appAppleId = number

/**
 * The build number of the app.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/bundleversion
 * @version 2.0+
 */
export type bundleVersion = string

/**
 * Use this identifier to report an external purchase token.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/externalpurchaseid
 * @version 2.10+
 */
export type externalPurchaseId = string

/**
 * The number of renewal dates that Apple could not extend.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/failedcount
 * @version 2.7+ (Notifications), 1.7+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/failedcount
 */
export type failedCount = number

/**
 * Use this identifier to detect duplicate deliveries.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/notificationuuid
 * @version 2.0+
 */
export type notificationUUID = string

/**
 * A UUID that identifies this request.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/requestidentifier
 * @version 2.7+ (Notifications), 1.1+ (Server API), 1.0+ (Retention Messaging)
 * @link https://developer.apple.com/documentation/appstoreserverapi/requestidentifier
 * @link https://developer.apple.com/documentation/retentionmessaging/requestidentifier
 */
export type requestIdentifier = string

/**
 * The compact JWS from Apple. Verify its signature before you use the payload.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/signedpayload
 * @version 2.0+ (Notifications), 1.5+ (Server API), 1.0+ (Retention Messaging)
 * @link https://developer.apple.com/documentation/appstoreserverapi/signedpayload
 * @link https://developer.apple.com/documentation/retentionmessaging/signedpayload
 */
export type signedPayload = string

/**
 * The storefronts that the extension request covers.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/storefrontcountrycodes
 * @version 2.7+ (Notifications), 1.7+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/storefrontcountrycodes
 */
export type storefrontCountryCodes = storefrontCountryCode[]

/**
 * The number of renewal dates that Apple extended.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/succeededcount
 * @version 2.7+ (Notifications), 1.7+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/succeededcount
 */
export type succeededCount = number

/**
 * The token creation time in milliseconds since the Unix epoch.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/tokencreationdate
 * @version 2.10+
 */
export type tokenCreationDate = number

/**
 * The token expiration time in milliseconds since the Unix epoch.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/tokenexpirationdate
 * @version 2.17+
 */
export type tokenExpirationDate = number

/**
 * The version string that Apple sent with this notification.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/version
 * @version 2.5+
 */
export type version = string

/**
 * The signature algorithm in the JWS header.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/alg
 * @version 2.0+ (Notifications), 1.0+ (Server API), 1.0+ (Retention Messaging)
 * @link https://developer.apple.com/documentation/appstoreserverapi/alg
 * @link https://developer.apple.com/documentation/retentionmessaging/alg
 */
export type alg = string

/**
 * The Base64 certificate chain, with the signing certificate first.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/x5c
 * @version 2.0+ (Notifications), 1.0+ (Server API), 1.0+ (Retention Messaging)
 * @link https://developer.apple.com/documentation/appstoreserverapi/x5c
 * @link https://developer.apple.com/documentation/retentionmessaging/x5c
 */
export type x5c = string[]

/**
 * The algorithm and certificate chain in the JWS header.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/jwsdecodedheader
 * @version 2.0+ (Notifications), 1.0+ (Server API), 1.0+ (Retention Messaging)
 * @link https://developer.apple.com/documentation/appstoreserverapi/jwsdecodedheader
 * @link https://developer.apple.com/documentation/retentionmessaging/jwsdecodedheader
 */
export interface JWSDecodedHeader {
  alg?: alg
  x5c?: x5c
}

/**
 * The signed app download transaction.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/jwsapptransaction
 * @version 2.19+ (Notifications), 1.17+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/jwsapptransaction
 */
export type JWSAppTransaction = string

/**
 * The signed purchase transaction.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/jwstransaction
 * @version 2.0+ (Notifications), 1.0+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/jwstransaction
 */
export type JWSTransaction = string

/**
 * The signed subscription renewal details.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/jwsrenewalinfo
 * @version 2.0+ (Notifications), 1.0+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/jwsrenewalinfo
 */
export type JWSRenewalInfo = string
