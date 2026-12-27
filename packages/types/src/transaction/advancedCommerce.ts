import type { revocationDate } from './revocationDateAndReason'

/**
 * The item in the bundle that this transaction or renewal covers.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercebundleitem
 * @version 2.25+ (Notifications), 1.25+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercebundleitem
 */
export interface advancedCommerceBundleItem {
  SKU?: advancedCommerceSKU
  description?: advancedCommerceDescription
  displayName?: advancedCommerceDisplayName
  price?: advancedCommercePrice
  taxCode?: advancedCommerceTaxCode
}

/**
 * Use this token to detect changes to the subscription.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommerceconsistencytoken
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommerceconsistencytoken
 */
export type advancedCommerceConsistencyToken = string

/**
 * A description of the item for the customer.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercedescription
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercedescription
 */
export type advancedCommerceDescription = string

/**
 * The display name and description of a purchase.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercedescriptors
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercedescriptors
 */
export interface advancedCommerceDescriptors {
  description?: advancedCommerceDescription
  displayName?: advancedCommerceDisplayName
}

/**
 * The item name that the customer sees.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercedisplayname
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercedisplayname
 */
export type advancedCommerceDisplayName = string

/**
 * The estimated tax in milliunits.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommerceestimatedtax
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommerceestimatedtax
 */
export type advancedCommerceEstimatedTax = number

/**
 * The maximum number of seats for this tier.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercemaximumseatquantity
 * @version 2.25+ (Notifications), 1.25+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercemaximumseatquantity
 */
export type advancedCommerceMaximumSeatQuantity = number

/**
 * The price, term and purpose of the offer.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommerceoffer
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommerceoffer
 */
export interface advancedCommerceOffer {
  period?: advancedCommerceOfferPeriod
  periodCount?: advancedCommercePeriodCount
  price?: advancedCommerceOfferPrice
  reason?: advancedCommerceReason
}

/**
 * The offer period in ISO 8601 format.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommerceofferperiod
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommerceofferperiod
 */
export enum advancedCommerceOfferPeriod {
  P3D = 'P3D',
  P1W = 'P1W',
  P2W = 'P2W',
  P1M = 'P1M',
  P2M = 'P2M',
  P3M = 'P3M',
  P6M = 'P6M',
  P9M = 'P9M',
  P1Y = 'P1Y',
}

/**
 * The offer price in milliunits.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommerceofferprice
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommerceofferprice
 */
export type advancedCommerceOfferPrice = number

/**
 * The partner that supplied this item.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercepartner
 * @version 2.25+ (Notifications), 1.25+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercepartner
 */
export interface advancedCommercePartner {
  id?: advancedCommercePartnerId
  name?: advancedCommercePartnerName
}

/**
 * The partner identifier for this item.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercepartnerid
 * @version 2.25+ (Notifications), 1.25+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercepartnerid
 */
export type advancedCommercePartnerId = string

/**
 * The name of the partner for this item.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercepartnername
 * @version 2.25+ (Notifications), 1.25+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercepartnername
 */
export type advancedCommercePartnerName = string

/**
 * The partners that supply this item.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercepartners
 * @version 2.25+ (Notifications), 1.25+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercepartners
 */
export type advancedCommercePartners = advancedCommercePartner[]

/**
 * The subscription period in ISO 8601 format.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommerceperiod
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommerceperiod
 */
export enum advancedCommercePeriod {
  P1W = 'P1W',
  P1M = 'P1M',
  P2M = 'P2M',
  P3M = 'P3M',
  P6M = 'P6M',
  P1Y = 'P1Y',
}

/**
 * The number of periods in the offer.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommerceperiodcount
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommerceperiodcount
 */
export type advancedCommercePeriodCount = number

/**
 * The item price in milliunits.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommerceprice
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommerceprice
 */
export type advancedCommercePrice = number

/**
 * The proposed price and the status of the change.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercepriceincreaseinfo
 * @version 2.20+ (Notifications), 1.19+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercepriceincreaseinfo
 */
export interface advancedCommercePriceIncreaseInfo {
  dependentSKUs?: advancedCommercePriceIncreaseInfoDependentSKU[]
  price?: advancedCommercePriceIncreaseInfoPrice
  status?: advancedCommercePriceIncreaseInfoStatus
}

/**
 * The SKU of an item that depends on the price change.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercepriceincreaseinfodependentsku
 * @version 2.20+ (Notifications), 1.19+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercepriceincreaseinfodependentsku
 */
export type advancedCommercePriceIncreaseInfoDependentSKU = string

/**
 * The proposed price in milliunits.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercepriceincreaseinfoprice
 * @version 2.20+ (Notifications), 1.19+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercepriceincreaseinfoprice
 */
export type advancedCommercePriceIncreaseInfoPrice = number

/**
 * The state of the proposed price change.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercepriceincreaseinfostatus
 * @version 2.20+ (Notifications), 1.19+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercepriceincreaseinfostatus
 */
export enum advancedCommercePriceIncreaseInfoStatus {
  SCHEDULED = 'SCHEDULED',
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
}

/**
 * The purpose of the offer.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercereason
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercereason
 */
export enum advancedCommerceReason {
  ACQUISITION = 'ACQUISITION',
  WIN_BACK = 'WIN_BACK',
  RETENTION = 'RETENTION',
}

/**
 * The amount, reason and date of an item refund.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercerefund
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercerefund
 */
export interface advancedCommerceRefund {
  refundAmount?: advancedCommerceRefundAmount
  refundDate?: advancedCommerceRefundDate
  refundReason?: advancedCommerceRefundReason
  refundType?: advancedCommerceRefundType
  revokedSeatQuantity?: advancedCommerceRevokedSeatQuantity
}

/**
 * The amount that Apple refunded, in milliunits.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercerefundamount
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercerefundamount
 */
export type advancedCommerceRefundAmount = number

/**
 * The refund time in milliseconds since the Unix epoch.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercerefunddate
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercerefunddate
 */
export type advancedCommerceRefundDate = number

/**
 * The reason for the refund.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercerefundreason
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercerefundreason
 */
export enum advancedCommerceRefundReason {
  UNINTENDED_PURCHASE = 'UNINTENDED_PURCHASE',
  FULFILLMENT_ISSUE = 'FULFILLMENT_ISSUE',
  UNSATISFIED_WITH_PURCHASE = 'UNSATISFIED_WITH_PURCHASE',
  LEGAL = 'LEGAL',
  OTHER = 'OTHER',
  MODIFY_ITEMS_REFUND = 'MODIFY_ITEMS_REFUND',
  SIMULATE_REFUND_DECLINE = 'SIMULATE_REFUND_DECLINE',
}

/**
 * The refunds for this item.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercerefunds
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercerefunds
 */
export type advancedCommerceRefunds = advancedCommerceRefund[]

/**
 * How Apple calculated the refund amount.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercerefundtype
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercerefundtype
 */
export enum advancedCommerceRefundType {
  FULL = 'FULL',
  PRORATED = 'PRORATED',
  CUSTOM = 'CUSTOM',
}

/**
 * The items and terms for the next Advanced Commerce renewal.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercerenewalinfo
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercerenewalinfo
 */
export interface advancedCommerceRenewalInfo {
  consistencyToken?: advancedCommerceConsistencyToken
  descriptors?: advancedCommerceDescriptors
  items?: advancedCommerceRenewalItems
  period?: advancedCommercePeriod
  requestReferenceId?: advancedCommerceRequestReferenceId
  taxCode?: advancedCommerceTaxCode
}

/**
 * One item for the next Advanced Commerce renewal.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercerenewalitem
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercerenewalitem
 */
export interface advancedCommerceRenewalItem {
  SKU?: advancedCommerceSKU
  bundleItem?: advancedCommerceBundleItem
  description?: advancedCommerceDescription
  displayName?: advancedCommerceDisplayName
  offer?: advancedCommerceOffer
  partners?: advancedCommercePartners
  price?: advancedCommercePrice
  priceIncreaseInfo?: advancedCommercePriceIncreaseInfo
  seatRenewalPriceTiers?: advancedCommerceSeatPriceTiers
}

/**
 * The items that the subscription will include at renewal.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercerenewalitems
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercerenewalitems
 */
export type advancedCommerceRenewalItems = advancedCommerceRenewalItem[]

/**
 * The reference you supplied with the Advanced Commerce request.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercerequestreferenceid
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercerequestreferenceid
 */
export type advancedCommerceRequestReferenceId = string

/**
 * The number of seats that the refund removed.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercerevokedseatquantity
 * @version 2.25+ (Notifications), 1.25+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercerevokedseatquantity
 */
export type advancedCommerceRevokedSeatQuantity = number

/**
 * The upper seat limit and unit price of one tier.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommerceseatpricetier
 * @version 2.25+ (Notifications), 1.25+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommerceseatpricetier
 */
export interface advancedCommerceSeatPriceTier {
  maximumSeatQuantity?: advancedCommerceMaximumSeatQuantity
  price?: advancedCommerceTierPrice
}

/**
 * The unit prices for different numbers of seats.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommerceseatpricetiers
 * @version 2.25+ (Notifications), 1.25+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommerceseatpricetiers
 */
export type advancedCommerceSeatPriceTiers = advancedCommerceSeatPriceTier[]

/**
 * The identifier of an item in your catalog.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercesku
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercesku
 */
export type advancedCommerceSKU = string

/**
 * The code that identifies the tax category.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercetaxcode
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercetaxcode
 */
export type advancedCommerceTaxCode = string

/**
 * The price before tax in milliunits.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercetaxexclusiveprice
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercetaxexclusiveprice
 */
export type advancedCommerceTaxExclusivePrice = number

/**
 * The tax rate as a decimal string.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercetaxrate
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercetaxrate
 */
export type advancedCommerceTaxRate = string

/**
 * The price per seat in milliunits.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercetierprice
 * @version 2.25+ (Notifications), 1.25+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercetierprice
 */
export type advancedCommerceTierPrice = number

/**
 * The items, prices and tax details of an Advanced Commerce purchase.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercetransactioninfo
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercetransactioninfo
 */
export interface advancedCommerceTransactionInfo {
  descriptors?: advancedCommerceDescriptors
  estimatedTax?: advancedCommerceEstimatedTax
  items?: advancedCommerceTransactionItems
  period?: advancedCommercePeriod
  requestReferenceId?: advancedCommerceRequestReferenceId
  taxCode?: advancedCommerceTaxCode
  taxExclusivePrice?: advancedCommerceTaxExclusivePrice
  taxRate?: advancedCommerceTaxRate
}

/**
 * One item in an Advanced Commerce purchase.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercetransactionitem
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercetransactionitem
 */
export interface advancedCommerceTransactionItem {
  SKU?: advancedCommerceSKU
  bundleItem?: advancedCommerceBundleItem
  description?: advancedCommerceDescription
  displayName?: advancedCommerceDisplayName
  offer?: advancedCommerceOffer
  partners?: advancedCommercePartners
  price?: advancedCommercePrice
  refunds?: advancedCommerceRefunds
  revocationDate?: revocationDate
  seatPriceTiers?: advancedCommerceSeatPriceTiers
}

/**
 * The items in the purchase.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/advancedcommercetransactionitems
 * @version 2.14+ (Notifications), 1.14+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercetransactionitems
 */
export type advancedCommerceTransactionItems = advancedCommerceTransactionItem[]
