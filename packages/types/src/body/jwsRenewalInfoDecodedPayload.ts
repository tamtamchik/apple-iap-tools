import type * as Transaction from '../transaction'
import type { environment } from './data'

/**
 * Subscription renewal details. The available fields depend on the subscription state.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/jwsrenewalinfodecodedpayload
 * @version 2.0+ (Notifications), 1.0+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/jwsrenewalinfodecodedpayload
 */
export interface jwsRenewalInfoDecodedPayload {
  appAccountToken?: Transaction.appAccountToken
  appTransactionId?: Transaction.appTransactionId
  autoRenewProductId?: Transaction.autoRenewProductId
  autoRenewStatus?: Transaction.autoRenewStatus
  bundleOriginalTransactionId?: Transaction.bundleOriginalTransactionId
  bundleProductId?: Transaction.bundleProductId
  bundleSubscriptionGroupIdentifier?: Transaction.bundleSubscriptionGroupIdentifier
  bundleTransactionId?: Transaction.bundleTransactionId
  currency?: Transaction.currency
  commitmentInfo?: Transaction.renewalCommitmentInfo
  eligibleWinBackOfferIds?: Transaction.eligibleWinBackOfferIds
  environment?: environment
  expirationIntent?: Transaction.expirationIntent
  gracePeriodExpiresDate?: Transaction.gracePeriodExpiresDate
  isInBillingRetryPeriod?: Transaction.isInBillingRetryPeriod
  willUnbundle?: Transaction.willUnbundle
  multiSeatInfo?: Transaction.RenewalMultiSeatInfo
  offerDiscountType?: Transaction.offerDiscountType
  offerIdentifier?: Transaction.offerIdentifier
  offerPeriod?: Transaction.offerPeriod
  offerType?: Transaction.offerType
  originalTransactionId?: Transaction.originalTransactionId
  priceIncreaseStatus?: Transaction.priceIncreaseStatus
  productId?: Transaction.productId
  recentSubscriptionStartDate?: Transaction.recentSubscriptionStartDate
  renewalBillingPlanType?: Transaction.renewalBillingPlanType
  renewalDate?: Transaction.renewalDate
  renewalPrice?: Transaction.renewalPrice
  renewalQuantity?: Transaction.renewalQuantity
  signedDate?: Transaction.signedDate
  advancedCommerceInfo?: Transaction.advancedCommerceRenewalInfo
}
