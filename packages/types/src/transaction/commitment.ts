import type {
  billingPeriodNumber,
  commitmentAutoRenewProductId,
  commitmentAutoRenewStatus,
  commitmentExpiresDate,
  commitmentPrice,
  commitmentRenewalBillingPlanType,
  commitmentRenewalDate,
  commitmentRenewalPrice,
  totalBillingPeriods,
} from './commitmentFields'

/**
 * The billing plan type for a subscription with a commitment, such as a monthly
 * subscription with a 12-month commitment.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/billingplantype
 * @version 2.21+ (Notifications), 1.21+ (Server API), 1.5+ (Retention Messaging)
 * @link https://developer.apple.com/documentation/appstoreserverapi/billingplantype
 * @link https://developer.apple.com/documentation/retentionmessaging/billingplantype
 */
export enum billingPlanType {
  /**
   * The customer pays for the full commitment up front.
   */
  BILLED_UPFRONT = 'BILLED_UPFRONT',

  /**
   * The customer pays for the commitment in monthly billing periods.
   */
  MONTHLY = 'MONTHLY',
}

/**
 * Commitment information for a transaction of a subscription with a commitment.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/transactioncommitmentinfo
 * @version 2.21+ (Notifications), 1.21+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/transactioncommitmentinfo
 */
export interface transactionCommitmentInfo {
  billingPeriodNumber?: billingPeriodNumber
  commitmentExpiresDate?: commitmentExpiresDate
  commitmentPrice?: commitmentPrice
  totalBillingPeriods?: totalBillingPeriods
}

/**
 * Commitment information for the renewal of a subscription with a commitment.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/renewalcommitmentinfo
 * @version 2.21+ (Notifications), 1.21+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/renewalcommitmentinfo
 */
export interface renewalCommitmentInfo {
  commitmentAutoRenewProductId?: commitmentAutoRenewProductId
  commitmentAutoRenewStatus?: commitmentAutoRenewStatus
  commitmentRenewalBillingPlanType?: commitmentRenewalBillingPlanType
  commitmentRenewalDate?: commitmentRenewalDate
  commitmentRenewalPrice?: commitmentRenewalPrice
}
