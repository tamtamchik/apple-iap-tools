/**
 * Send this information only after the customer consents.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/consumptionrequest
 * @version 1.19+
 */
export interface ConsumptionRequest {
  customerConsented: customerConsented
  consumptionPercentage?: consumptionPercentage
  deliveryStatus: deliveryStatus
  refundPreference?: refundPreference
  sampleContentProvided: sampleContentProvided
}

/**
 * The fraction that the customer consumed, from 0 to 100000 milliunits of a percent.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/consumptionpercentage
 * @version 1.19+
 */
export type consumptionPercentage = number

/**
 * Set this value to true only if the customer consented to data sharing.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/customerconsented
 * @version 1.0+
 */
export type customerConsented = boolean

/**
 * Indicate whether the customer received a product that works as expected.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/deliverystatus
 * @version 1.19+
 */
export enum deliveryStatus {
  DELIVERED = 'DELIVERED',
  UNDELIVERED_QUALITY_ISSUE = 'UNDELIVERED_QUALITY_ISSUE',
  UNDELIVERED_WRONG_ITEM = 'UNDELIVERED_WRONG_ITEM',
  UNDELIVERED_SERVER_OUTAGE = 'UNDELIVERED_SERVER_OUTAGE',
  UNDELIVERED_OTHER = 'UNDELIVERED_OTHER',
}

/**
 * Your recommendation for the refund request. Apple decides whether to issue a refund.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/refundpreference
 * @version 1.19+
 */
export enum refundPreference {
  DECLINE = 'DECLINE',
  GRANT_FULL = 'GRANT_FULL',
  GRANT_PRORATED = 'GRANT_PRORATED',
}

/**
 * True if the customer could try a sample before purchase.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/samplecontentprovided
 * @version 1.0+
 */
export type sampleContentProvided = boolean
