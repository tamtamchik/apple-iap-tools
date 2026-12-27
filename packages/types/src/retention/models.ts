/**
 * Base64 data for an Advanced Commerce offer or plan change.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/advancedcommercedata
 * @version 1.2+
 */
export type advancedCommerceData = string

/**
 * The offer or plan change for an Advanced Commerce subscription.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/advancedcommerceinfo
 * @version 1.2+
 */
export interface advancedCommerceInfo {
  messageIdentifier: messageIdentifier
  advancedCommerceData: advancedCommerceData
}

/**
 * The signature algorithm in the JWS header.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/alg
 * @version 1.0+
 */
export type alg = string

/**
 * An alternative subscription plan for the customer.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/alternateproduct
 * @version 1.0+
 */
export interface alternateProduct {
  messageIdentifier: messageIdentifier
  productId: productId
  billingPlanType?: billingPlanType
}

/**
 * An image description of up to 150 characters for VoiceOver.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/alttext
 * @version 1.0+
 */
export type altText = string

/**
 * The numeric App Store identifier of the app.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/appappleid
 * @version 1.0+
 */
export type appAppleId = number

/**
 * How the customer pays for a subscription commitment.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/billingplantype
 * @version 1.5+
 */
export enum billingPlanType {
  BILLED_UPFRONT = 'BILLED_UPFRONT',
  MONTHLY = 'MONTHLY',
}

/**
 * The message body can contain up to 144 characters.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/body
 * @version 1.0+
 */
export type body = string

/**
 * One line of text with an image and its accessible description.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/bulletpoint
 * @version 1.4+
 */
export interface BulletPoint {
  altText: altText
  imageIdentifier: imageIdentifier
  text: bulletPointText
}

/**
 * Use up to 66 characters for one bullet point.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/bulletpointtext
 * @version 1.4+
 */
export type bulletPointText = string

/**
 * The subscription and locale from a verified request.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/decodedrealtimerequestbody
 * @version 1.0+
 */
export interface DecodedRealtimeRequestBody {
  originalTransactionId: originalTransactionId
  appAppleId: appAppleId
  productId: productId
  userLocale: locale
  requestIdentifier: requestIdentifier
  environment: environment
  signedDate: signedDate
}

/**
 * The message to use for a product and locale.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/defaultconfigurationrequest
 * @version 1.0+
 */
export interface DefaultConfigurationRequest {
  messageIdentifier: messageIdentifier
}

/**
 * The current default message for a product and locale.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/defaultconfigurationresponse
 * @version 1.4+
 */
export interface DefaultConfigurationResponse {
  messageIdentifier: messageIdentifier
}

/**
 * The App Store environment that sent the data.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/environment
 * @version 1.1+
 */
export type environment = 'Sandbox' | 'Production'

/**
 * The number of failures for each error key.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/failures
 * @version 1.3+
 */
export type Failures = Record<string, number>

/**
 * The images that you uploaded for retention messages.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/getimagelistresponse
 * @version 1.0+
 */
export interface GetImageListResponse {
  imageIdentifiers?: GetImageListResponseItem[]
}

/**
 * One image and its review status.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/getimagelistresponseitem
 * @version 1.0+
 */
export interface GetImageListResponseItem {
  imageIdentifier?: imageIdentifier
  imageSize?: imageSize
  imageState?: imageState
}

/**
 * The messages that you submitted for review.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/getmessagelistresponse
 * @version 1.0+
 */
export interface GetMessageListResponse {
  messageIdentifiers?: GetMessageListResponseItem[]
}

/**
 * One message and its review status.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/getmessagelistresponseitem
 * @version 1.0+
 */
export interface GetMessageListResponseItem {
  messageIdentifier?: messageIdentifier
  messageState?: messageState
}

/**
 * The message title can contain up to 66 characters.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/header
 * @version 1.0+
 */
export type header = string

/**
 * The header appears above the body by default.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/headerposition
 * @version 1.4+
 */
export enum headerPosition {
  ABOVE_BODY = 'ABOVE_BODY',
  ABOVE_IMAGE = 'ABOVE_IMAGE',
}

/**
 * A UUID that identifies an image in a retention message.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/imageidentifier
 * @version 1.0+
 */
export type imageIdentifier = string

/**
 * The default size is FULL_SIZE.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/imagesize
 * @version 1.4+
 */
export enum imageSize {
  FULL_SIZE = 'FULL_SIZE',
  UNIVERSAL_ASSET = 'UNIVERSAL_ASSET',
  BULLET_POINT = 'BULLET_POINT',
}

/**
 * Apple must approve the image before the App Store can show it.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/imagestate
 * @version 1.0+
 */
export enum imageState {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

/**
 * The algorithm and certificate chain in the JWS header.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/jwsdecodedheader
 * @version 1.0+
 */
export interface JWSDecodedHeader {
  alg?: alg
  x5c?: x5c
}

/**
 * The language and region for the message.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/locale
 * @version 1.0+
 */
export type locale = string

/**
 * A retention message without an offer or a change of plan.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/message
 * @version 1.0+
 */
export interface message {
  messageIdentifier: messageIdentifier
}

/**
 * The identifier of a retention message.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/messageidentifier
 * @version 1.0+
 */
export type messageIdentifier = string

/**
 * Only APPROVED messages can appear in the App Store.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/messagestate
 * @version 1.0+
 */
export enum messageState {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

/**
 * The original transaction for the subscription.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/originaltransactionid
 * @version 1.0+
 */
export type originalTransactionId = string

/**
 * The test duration, request counts and thresholds that determine the result.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/performancetestconfig
 * @version 1.3+
 */
export interface PerformanceTestConfig {
  maxConcurrentRequests: number
  /** Maximum response time in milliseconds. */
  responseTimeThreshold: number
  /** Minimum percentage of successful requests. */
  successRateThreshold: number
  /** Test duration in milliseconds. */
  totalDuration: number
  totalRequests: number
}

/**
 * Provide a sandbox subscription to test your endpoint.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/performancetestrequest
 * @version 1.3+
 */
export interface PerformanceTestRequest {
  originalTransactionId: originalTransactionId
}

/**
 * The test configuration and the identifier for the results request.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/performancetestresponse
 * @version 1.3+
 */
export interface PerformanceTestResponse {
  config: PerformanceTestConfig
  requestId: requestId
}

/**
 * Response times in milliseconds for the sandbox test.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/performancetestresponsetimes
 * @version 1.3+
 */
export interface PerformanceTestResponseTimes {
  average: number
  p50: number
  p90: number
  p95: number
  p99: number
}

/**
 * The sandbox test status, response times and failure counts.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/performancetestresultresponse
 * @version 1.3+
 */
export interface PerformanceTestResultResponse {
  config: PerformanceTestConfig
  failures: Failures
  numPending: number
  responseTimes: PerformanceTestResponseTimes
  result: PerformanceTestStatus
  successRate: number
  target: string
}

/**
 * The current state of the sandbox test.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/performanceteststatus
 * @version 1.3+
 */
export enum PerformanceTestStatus {
  PENDING = 'PENDING',
  PASS = 'PASS',
  FAIL = 'FAIL',
}

/**
 * The subscription product identifier from App Store Connect.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/productid
 * @version 1.0+
 */
export type productId = string

/**
 * Select one signature format for the promotional offer.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/promotionaloffer
 * @version 1.0+
 */
export type promotionalOffer = { messageIdentifier: messageIdentifier } & (
  | {
      promotionalOfferSignatureV1: promotionalOfferSignatureV1
      promotionalOfferSignatureV2?: never
    }
  | {
      promotionalOfferSignatureV2: promotionalOfferSignatureV2
      promotionalOfferSignatureV1?: never
    }
)

/**
 * The original offer signature and its parameters.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/promotionaloffersignaturev1
 * @version 1.0+
 */
export interface promotionalOfferSignatureV1 {
  encodedSignature: string
  productId: productId
  nonce: string
  timestamp: number
  keyId: string
  offerIdentifier: string
  appAccountToken?: string
}

/**
 * The JWS for the promotional offer.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/promotionaloffersignaturev2
 * @version 1.0+
 */
export type promotionalOfferSignatureV2 = string

/**
 * Verify the signed request before you select a retention message.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/realtimerequestbody
 * @version 1.0+
 */
export interface RealtimeRequestBody {
  signedPayload: signedPayload
}

/**
 * Choose one response. Use an approved message for the customer’s locale.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/realtimeresponsebody
 * @version 1.0+
 */
export type RealtimeResponseBody =
  | {
      message: message
      alternateProduct?: never
      promotionalOffer?: never
      advancedCommerceInfo?: never
    }
  | {
      message?: never
      alternateProduct: alternateProduct
      promotionalOffer?: never
      advancedCommerceInfo?: never
    }
  | {
      message?: never
      alternateProduct?: never
      promotionalOffer: promotionalOffer
      advancedCommerceInfo?: never
    }
  | {
      message?: never
      alternateProduct?: never
      promotionalOffer?: never
      advancedCommerceInfo: advancedCommerceInfo
    }

/**
 * The HTTPS endpoint that receives requests from Apple. The URL can contain up to 256 characters.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/realtimeurl
 * @version 1.4+
 */
export type realtimeURL = string

/**
 * The HTTPS endpoint that you want Apple to call.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/realtimeurlrequest
 * @version 1.4+
 */
export interface RealtimeUrlRequest {
  realtimeURL: realtimeURL
}

/**
 * The current endpoint for real-time requests.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/realtimeurlresponse
 * @version 1.4+
 */
export interface RealtimeUrlResponse {
  realtimeURL: realtimeURL
}

/**
 * Use this identifier to request the performance test results.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/requestid
 * @version 1.3+
 */
export type requestId = string

/**
 * A UUID that identifies this request.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/requestidentifier
 * @version 1.0+
 */
export type requestIdentifier = string

/**
 * The result of one attempt to contact your server.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/sendattemptresult
 * @version 1.3+
 */
export enum sendAttemptResult {
  SUCCESS = 'SUCCESS',
  CIRCULAR_REDIRECT = 'CIRCULAR_REDIRECT',
  INVALID_RESPONSE = 'INVALID_RESPONSE',
  NO_RESPONSE = 'NO_RESPONSE',
  OTHER = 'OTHER',
  PREMATURE_CLOSE = 'PREMATURE_CLOSE',
  SOCKET_ISSUE = 'SOCKET_ISSUE',
  TIMED_OUT = 'TIMED_OUT',
  TLS_ISSUE = 'TLS_ISSUE',
  UNSUCCESSFUL_HTTP_RESPONSE_CODE = 'UNSUCCESSFUL_HTTP_RESPONSE_CODE',
  UNSUPPORTED_CHARSET = 'UNSUPPORTED_CHARSET',
}

/**
 * The time Apple signed the data, in milliseconds since the Unix epoch.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/signeddate
 * @version 1.1+
 */
export type signedDate = number

/**
 * The compact JWS from Apple. Verify its signature before you use the payload.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/signedpayload
 * @version 1.0+
 */
export type signedPayload = string

/**
 * The image to display with the message and its text description.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/uploadmessageimage
 * @version 1.0+
 */
export interface UploadMessageImage {
  imageIdentifier: imageIdentifier
  altText: altText
}

/**
 * The message text and optional visual elements for review.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/uploadmessagerequestbody
 * @version 1.0+
 */
export interface UploadMessageRequestBody {
  header: header
  body: body
  image?: UploadMessageImage
  /** Include up to five bullet points. */
  bulletPoints?: BulletPoint[]
  headerPosition?: headerPosition
}

/**
 * The Base64 certificate chain, with the signing certificate first.
 *
 * @link https://developer.apple.com/documentation/retentionmessaging/x5c
 * @version 1.0+
 */
export type x5c = string[]
