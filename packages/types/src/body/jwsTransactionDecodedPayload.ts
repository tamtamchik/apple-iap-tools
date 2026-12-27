import type * as Transaction from '../transaction'
import type { environment } from './data'

/**
 * Purchase details. The available fields depend on the product and transaction state.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/jwstransactiondecodedpayload
 * @version 2.0+ (Notifications), 1.0+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/jwstransactiondecodedpayload
 */
export interface jwsTransactionDecodedPayload {
  additionalTransactionReason?: Transaction.additionalTransactionReason
  appAccountToken?: Transaction.appAccountToken
  appTransactionId?: Transaction.appTransactionId
  bundleId?: Transaction.bundleId
  bundleOriginalTransactionId?: Transaction.bundleOriginalTransactionId
  bundleProductId?: Transaction.bundleProductId
  bundleSubscriptionGroupIdentifier?: Transaction.bundleSubscriptionGroupIdentifier
  bundleTransactionId?: Transaction.bundleTransactionId
  billingPlanType?: Transaction.billingPlanType
  currency?: Transaction.currency
  commitmentInfo?: Transaction.transactionCommitmentInfo
  environment?: environment
  expiresDate?: Transaction.expiresDate
  inAppOwnershipType?: Transaction.inAppOwnershipType
  isUpgraded?: Transaction.isUpgraded
  multiSeatInfo?: Transaction.TransactionMultiSeatInfo
  offerDiscountType?: Transaction.offerDiscountType
  offerIdentifier?: Transaction.offerIdentifier
  offerPeriod?: Transaction.offerPeriod
  offerType?: Transaction.offerType
  originalPurchaseDate?: Transaction.originalPurchaseDate
  originalTransactionId?: Transaction.originalTransactionId
  previousOriginalTransactionId?: Transaction.previousOriginalTransactionId
  price?: Transaction.price
  productId?: Transaction.productId
  purchaseDate?: Transaction.purchaseDate
  quantity?: Transaction.quantity
  revocationDate?: Transaction.revocationDate
  revocationPercentage?: Transaction.revocationPercentage
  revocationReason?: Transaction.revocationReason
  revocationType?: Transaction.revocationType
  signedDate?: Transaction.signedDate
  storefront?: Transaction.storefront
  storefrontId?: Transaction.storefrontId
  subscriptionGroupIdentifier?: Transaction.subscriptionGroupIdentifier
  transactionId?: Transaction.transactionId
  transactionReason?: Transaction.transactionReason
  type?: Transaction.productType
  webOrderLineItemId?: Transaction.webOrderLineItemId
  advancedCommerceInfo?: Transaction.advancedCommerceTransactionInfo
}
