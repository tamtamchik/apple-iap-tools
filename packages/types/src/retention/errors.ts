/**
 * Error codes that Apple returns for unsuccessful requests.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/error-codes
 */
export enum ErrorCode {
  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/alttexttoolongerror
   * @version 1.0+
   */
  AltTextTooLongError = 4000175,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/badrequestaboveimagerequiresanimageerror
   * @version 1.4+
   */
  BadRequestAboveImageRequiresAnImageError = 4000224,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/badrequestapptransactionidforunsupportedendpointerror
   * @version 1.4+
   */
  BadRequestAppTransactionIdForUnsupportedEndpointError = 4000048,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/badrequestbulletpointtexttoolongerror
   * @version 1.4+
   */
  BadRequestBulletPointTextTooLongError = 4000219,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/badrequestimagesizeerror
   * @version 1.4+
   */
  BadRequestImageSizeError = 4000216,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/badrequestinvalidtextfielderror
   * @version 1.6+
   */
  BadRequestInvalidTextFieldError = 4000250,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/badrequestrealtimeurlerror
   * @version 1.4+
   */
  BadRequestRealtimeUrlError = 4000215,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/badrequesttoomanybulletpointserror
   * @version 1.4+
   */
  BadRequestTooManyBulletPointsError = 4000218,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/badrequesttransactioniderror
   * @version 1.4+
   */
  BadRequestTransactionIdError = 4000006,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/badrequesttransactionidnototiderror
   * @version 1.4+
   */
  BadRequestTransactionIdNotOtidError = 4000187,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/badrequesttransactionidnotsupportedforfamilysharingerror
   * @version 1.4+
   */
  BadRequestTransactionIdNotSupportedForFamilySharingError = 4000185,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/bodytoolongerror
   * @version 1.0+
   */
  BodyTooLongError = 4000163,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/defaultmessagenotfounderror
   * @version 1.4+
   */
  DefaultMessageNotFoundError = 4040020,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/existingperformancetestrunerror
   * @version 1.3+
   */
  ExistingPerformanceTestRunError = 4000213,

  /**
   * The app must be the principal app for this bundle or suite.
   * The 1.7 changelog lists this error on 2026-12-16.
   *
   * @link https://developer.apple.com/documentation/retentionmessaging/forbiddenappnotbundleprincipalapperror
   * @version 1.5+
   */
  ForbiddenAppNotBundlePrincipalAppError = 4030036,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/forbiddennopassingtesterror
   * @version 1.4+
   */
  ForbiddenNoPassingTestError = 4030026,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/generalinternalerror
   * @version 1.0+
   */
  GeneralInternalError = 5000000,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/headertoolongerror
   * @version 1.0+
   */
  HeaderTooLongError = 4000162,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/imagealreadyexistserror
   * @version 1.0+
   */
  ImageAlreadyExistsError = 4090000,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/imageinuseerror
   * @version 1.0+
   */
  ImageInUseError = 4030019,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/imagenotapprovederror
   * @version 1.0+
   */
  ImageNotApprovedError = 4030018,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/imagenotfounderror
   * @version 1.0+
   */
  ImageNotFoundError = 4040014,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/invalidimageerror
   * @version 1.0+
   */
  InvalidImageError = 4000161,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/invalidlocaleerror
   * @version 1.0+
   */
  InvalidLocaleError = 4000164,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/invalidperformancetestrequesterror
   * @version 1.3+
   */
  InvalidPerformanceTestRequestError = 4000211,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/invalidproductiderror
   * @version 1.0+
   */
  InvalidProductIdError = 4000023,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/invalidrequestiderror
   * @version 1.3+
   */
  InvalidRequestIdError = 4000212,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/maximumnumberofimagesreachederror
   * @version 1.0+
   */
  MaximumNumberOfImagesReachedError = 4030014,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/maximumnumberofmessagesreachederror
   * @version 1.0+
   */
  MaximumNumberOfMessagesReachedError = 4030016,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/messagealreadyexistserror
   * @version 1.0+
   */
  MessageAlreadyExistsError = 4090001,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/messagenotapprovederror
   * @version 1.0+
   */
  MessageNotApprovedError = 4030017,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/messagenotfounderror
   * @version 1.0+
   */
  MessageNotFoundError = 4040015,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/performancetestrunnotfounderror
   * @version 1.3+
   */
  PerformanceTestRunNotFoundError = 4040018,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/ratelimitexceedederror
   * @version 1.0+
   */
  RateLimitExceededError = 4290000,

  /**
   * @link https://developer.apple.com/documentation/retentionmessaging/realtimeurlnotfounderror
   * @version 1.4+
   */
  RealtimeUrlNotFoundError = 4040021,
}
