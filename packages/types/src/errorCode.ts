/**
 * Error codes that Apple returns for unsuccessful requests.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/error-codes
 */
export enum ErrorCode {
  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/accountnotfounderror
   * @version 1.0+
   */
  AccountNotFoundError = 4040001,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/accountnotfoundretryableerror
   * @version 1.0+
   */
  AccountNotFoundRetryableError = 4040002,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercetransactionnotsupportederror
   * @version 1.19+
   */
  AdvancedCommerceTransactionNotSupportedError = 4000210,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/appnotfounderror
   * @version 1.0+
   */
  AppNotFoundError = 4040003,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/appnotfoundretryableerror
   * @version 1.0+
   */
  AppNotFoundRetryableError = 4040004,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/apptransactiondoesnotexisterror
   * @version 1.17+
   */
  AppTransactionDoesNotExistError = 4040019,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/apptransactionidnotfounderror
   * @version 1.23+
   */
  AppTransactionIdNotFoundError = 4040023,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/apptransactionidnotsupportederror
   * @version 1.15+
   */
  AppTransactionIdNotSupportedError = 4000048,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/assignedsubscriptionextensionineligibleerror
   * @version 1.22+
   */
  AssignedSubscriptionExtensionIneligibleError = 4030028,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/bundletransactionidnotsupportederror
   * @version 1.23+
   */
  BundleTransactionIdNotSupportedError = 4000241,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/consumptionpercentageautorenewablesubscriptionerror
   * @version 1.19+
   */
  ConsumptionPercentageAutoRenewableSubscriptionError = 4000209,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/consumptionpercentageoutofrangeerror
   * @version 1.19+
   */
  ConsumptionPercentageOutOfRangeError = 4000207,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/familysharedsubscriptionextensionineligibleerror
   * @version 1.8+
   */
  FamilySharedSubscriptionExtensionIneligibleError = 4030007,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/familytransactionnotsupportederror
   * @version 1.16+
   */
  FamilyTransactionNotSupportedError = 4000185,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/generalbadrequesterror
   * @version 1.1+
   */
  GeneralBadRequestError = 4000000,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/generalinternalerror
   * @version 1.0+
   */
  GeneralInternalError = 5000000,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/generalinternalretryableerror
   * @version 1.0+
   */
  GeneralInternalRetryableError = 5000001,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/groupnotfounderror
   * @version 1.22+
   */
  GroupNotFoundError = 4040022,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidaccounttenureerror
   * @version 1.9+
   */
  InvalidAccountTenureError = 4000032,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidappaccounttokenerror
   * @version 1.9+
   */
  InvalidAppAccountTokenError = 4000033,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidappaccounttokenuuiderror
   * @version 1.16+
   */
  InvalidAppAccountTokenUUIDError = 4000183,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidappidentifiererror
   * @version 1.0+
   */
  InvalidAppIdentifierError = 4000002,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidassignedtransactionnotsupportederror
   * @version 1.22+
   */
  InvalidAssignedTransactionNotSupportedError = 4000227,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidconsumptionstatuserror
   * @version 1.9+
   */
  InvalidConsumptionStatusError = 4000034,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidcustomerconsentederror
   * @version 1.9+
   */
  InvalidCustomerConsentedError = 4000035,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invaliddeliverystatuserror
   * @version 1.9+
   */
  InvalidDeliveryStatusError = 4000036,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidemptystorefrontcountrycodelisterror
   * @version 1.7+
   */
  InvalidEmptyStorefrontCountryCodeListError = 4000027,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidenddateerror
   * @version 1.5+
   */
  InvalidEndDateError = 4000016,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidexcluderevokederror
   * @version 1.5+
   */
  InvalidExcludeRevokedError = 4000025,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidextendbydayserror
   * @version 1.1+
   */
  InvalidExtendByDaysError = 4000009,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidextendreasoncodeerror
   * @version 1.1+
   */
  InvalidExtendReasonCodeError = 4000010,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidgroupiderror
   * @version 1.22+
   */
  InvalidGroupIdError = 4000225,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidinappownershiptypeerror
   * @version 1.5+
   */
  InvalidInAppOwnershipTypeError = 4000026,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidlifetimedollarspurchasederror
   * @version 1.9+
   */
  InvalidLifetimeDollarsPurchasedError = 4000037,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidlifetimedollarsrefundederror
   * @version 1.9+
   */
  InvalidLifetimeDollarsRefundedError = 4000038,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidlimiterror
   * @version 1.22+
   */
  InvalidLimitError = 4000004,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidnotificationtypeerror
   * @version 1.5+
   */
  InvalidNotificationTypeError = 4000018,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidoriginaltransactioniderror
   * @version 1.0+
   */
  InvalidOriginalTransactionIdError = 4000008,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidpaginationtokenerror
   * @version 1.5+
   */
  InvalidPaginationTokenError = 4000014,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidplatformerror
   * @version 1.9+
   */
  InvalidPlatformError = 4000039,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidplaytimeerror
   * @version 1.9+
   */
  InvalidPlayTimeError = 4000040,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidproductiderror
   * @version 1.5+
   */
  InvalidProductIdError = 4000023,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidproducttypeerror
   * @version 1.5+
   */
  InvalidProductTypeError = 4000022,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidrefundpreferenceerror
   * @version 1.11+
   */
  InvalidRefundPreferenceError = 4000044,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidrequestidentifiererror
   * @version 1.1+
   */
  InvalidRequestIdentifierError = 4000011,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidrequestrevisionerror
   * @version 1.0+
   */
  InvalidRequestRevisionError = 4000005,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidrevokederror
   * @version 1.8+
   */
  InvalidRevokedError = 4000030,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidsamplecontentprovidederror
   * @version 1.9+
   */
  InvalidSampleContentProvidedError = 4000041,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidsorterror
   * @version 1.5+
   */
  InvalidSortError = 4000021,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidstartdateerror
   * @version 1.5+
   */
  InvalidStartDateError = 4000015,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidstatuserror
   * @version 1.8+
   */
  InvalidStatusError = 4000031,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidstorefrontcountrycodeerror
   * @version 1.7+
   */
  InvalidStorefrontCountryCodeError = 4000028,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidsubscriptiongroupidentifiererror
   * @version 1.5+
   */
  InvalidSubscriptionGroupIdentifierError = 4000024,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidtestnotificationtokenerror
   * @version 1.5+
   */
  InvalidTestNotificationTokenError = 4000020,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidtransactioniderror
   * @version 1.8+
   */
  InvalidTransactionIdError = 4000006,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidtransactionnotconsumableerror
   * @version 1.9+
   */
  InvalidTransactionNotConsumableError = 4000043,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invalidtransactiontypenotsupportederror
   * @version 1.11+
   */
  InvalidTransactionTypeNotSupportedError = 4000047,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/invaliduserstatuserror
   * @version 1.9+
   */
  InvalidUserStatusError = 4000042,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/multiplefilterssuppliederror
   * @version 1.5+
   */
  MultipleFiltersSuppliedError = 4000019,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/noavailableseatserror
   * @version 1.23+
   */
  NoAvailableSeatsError = 4000251,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/originaltransactionidnotfounderror
   * @version 1.0+
   */
  OriginalTransactionIdNotFoundError = 4040005,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/originaltransactionidnotfoundretryableerror
   * @version 1.0+
   */
  OriginalTransactionIdNotFoundRetryableError = 4040006,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/paginationtokenexpirederror
   * @version 1.5+
   */
  PaginationTokenExpiredError = 4000017,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/ratelimitexceedederror
   * @version 1.8+
   */
  RateLimitExceededError = 4290000,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/seatclaimidnotfounderror
   * @version 1.23+
   */
  SeatClaimIdNotFoundError = 4040025,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/servernotificationurlnotfounderror
   * @version 1.5+
   */
  ServerNotificationURLNotFoundError = 4040007,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/startdateafterenddateerror
   * @version 1.5+
   */
  StartDateAfterEndDateError = 4000013,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/startdatetoofarinpasterror
   * @version 1.5+
   */
  StartDateTooFarInPastError = 4000012,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/statusrequestnotfounderror
   * @version 1.8+
   */
  StatusRequestNotFoundError = 4040009,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/subscriptionextensionineligibleerror
   * @version 1.1+
   */
  SubscriptionExtensionIneligibleError = 4030004,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/subscriptionmaxextensionerror
   * @version 1.1+
   */
  SubscriptionMaxExtensionError = 4030005,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/subscriptionnotactiveerror
   * @version 1.23+
   */
  SubscriptionNotActiveError = 4030039,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/testnotificationnotfounderror
   * @version 1.5+
   */
  TestNotificationNotFoundError = 4040008,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/transactionidisnotoriginaltransactioniderror
   * @version 1.16+
   */
  TransactionIdIsNotOriginalTransactionIdError = 4000187,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/transactionidnotfounderror
   * @version 1.8+
   */
  TransactionIdNotFoundError = 4040010,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/transactionnotdevmanagedgrouperror
   * @version 1.23+
   */
  TransactionNotDevManagedGroupError = 4000273,

  /**
   * @link https://developer.apple.com/documentation/appstoreserverapi/undeliveredconsumptionpercentagenonzeroerror
   * @version 1.19+
   */
  UndeliveredConsumptionPercentageNonZeroError = 4000208,
}
