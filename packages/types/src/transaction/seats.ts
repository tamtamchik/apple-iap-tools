/**
 * APPLE or DEVELOPER identifies who manages invitations.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/invitationmanagement
 * @version 2.23+ (Notifications), 1.23+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/invitationmanagement
 */
export enum invitationManagement {
  APPLE = 'APPLE',
  DEVELOPER = 'DEVELOPER',
}

/**
 * SEAT_ADDITION identifies a purchase of more seats.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/additionaltransactionreason
 * @version 2.23+ (Notifications), 1.23+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/additionaltransactionreason
 */
export enum additionalTransactionReason {
  SEAT_ADDITION = 'SEAT_ADDITION',
}

/**
 * The number of seats for the next renewal.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/renewalquantity
 * @version 2.23+ (Notifications), 1.23+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/renewalquantity
 */
export type renewalQuantity = number

/**
 * The number of seats that Apple revoked.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/revokedseatquantity
 * @version 2.23+ (Notifications), 1.23+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/revokedseatquantity
 */
export type revokedSeatQuantity = number

/**
 * The price per seat in milliunits of the currency.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/tierprice
 * @version 2.23+ (Notifications), 1.23+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/tierprice
 */
export type tierPrice = number

/**
 * The number of seats in this price tier.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/tierquantity
 * @version 2.23+ (Notifications), 1.23+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/tierquantity
 */
export type tierQuantity = number

/**
 * The price and seat count for one tier.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/multiseatpricetier
 * @version 2.23+ (Notifications), 1.23+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/multiseatpricetier
 */
export interface MultiSeatPriceTier {
  price?: tierPrice
  quantity?: tierQuantity
}

/**
 * The invitation method, price tiers and revoked seats for this transaction.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/transactionmultiseatinfo
 * @version 2.23+ (Notifications), 1.23+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/transactionmultiseatinfo
 */
export interface TransactionMultiSeatInfo {
  invitationManagement?: invitationManagement
  priceTiers?: MultiSeatPriceTier[]
  revokedSeatQuantity?: revokedSeatQuantity
}

/**
 * Seat prices for the next renewal.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/renewalmultiseatinfo
 * @version 2.23+ (Notifications), 1.23+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/renewalmultiseatinfo
 */
export interface RenewalMultiSeatInfo {
  renewalPriceTiers?: MultiSeatPriceTier[]
}
