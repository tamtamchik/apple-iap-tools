/**
 * Identifies the same bundle or suite across renewals within a developer account.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/bundleoriginaltransactionid
 * @version 2.26+ (Notifications), 1.26+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/bundleoriginaltransactionid
 */
export type bundleOriginalTransactionId = string

/**
 * The product identifier of the bundle or suite. Renewal information identifies the next plan.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/bundleproductid
 * @version 2.26+ (Notifications), 1.26+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/bundleproductid
 */
export type bundleProductId = string

/**
 * The subscription group of the bundle or suite.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/bundlesubscriptiongroupidentifier
 * @version 2.26+ (Notifications), 1.26+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/bundlesubscriptiongroupidentifier
 */
export type bundleSubscriptionGroupIdentifier = string

/**
 * Identifies one purchase or renewal of a bundle or suite within a developer account.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/bundletransactionid
 * @version 2.26+ (Notifications), 1.26+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/bundletransactionid
 */
export type bundleTransactionId = string

/**
 * True if the product will renew separately when the customer leaves a bundle.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/willunbundle
 * @version 2.26+ (Notifications), 1.26+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/willunbundle
 */
export type willUnbundle = boolean

/**
 * Identifies the previous subscription after migration or a change to or from a bundle.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/previousoriginaltransactionid
 * @version 2.16+ (Notifications), 1.0+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/previousoriginaltransactionid
 */
export type previousOriginalTransactionId = string
