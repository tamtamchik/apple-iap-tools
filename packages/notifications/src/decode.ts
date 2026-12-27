import { verifySignedPayload } from '@tamtamchik/app-store-server-core'
import type { Body } from '@tamtamchik/app-store-server-types'

const isDataNotificationBody = (
  body: Body.responseBodyV2Decoded,
): body is Body.responseBodyV2DecodedData => !!body.data

const isAppDataNotificationBody = (
  body: Body.responseBodyV2Decoded,
): body is Body.responseBodyV2DecodedAppData => !!body.appData

const isSummaryNotificationBody = (
  body: Body.responseBodyV2Decoded,
): body is Body.responseBodyV2DecodedSummary => !!body.summary

const isExternalPurchaseTokenNotificationBody = (
  body: Body.responseBodyV2Decoded,
): body is Body.responseBodyV2DecodedExternalPurchaseToken => !!body.externalPurchaseToken

interface DecodeResultGeneric {
  body: Body.responseBodyV2Decoded
}

interface DecodeResultData extends DecodeResultGeneric {
  body: Body.responseBodyV2DecodedData

  /**
   * The decoded transaction information. `undefined` for data notifications
   * that carry no signedTransactionInfo, such as TEST.
   */
  transactionPayload: Body.jwsTransactionDecodedPayload | undefined

  pendingRenewalInfoPayload: Body.jwsRenewalInfoDecodedPayload | undefined
  appTransactionPayload?: never
}

interface DecodeResultSummary extends DecodeResultGeneric {
  body: Body.responseBodyV2DecodedSummary
  transactionPayload?: never
  pendingRenewalInfoPayload?: never
  appTransactionPayload?: never
}

interface DecodeResultExternalPurchaseToken extends DecodeResultGeneric {
  body: Body.responseBodyV2DecodedExternalPurchaseToken
  transactionPayload?: never
  pendingRenewalInfoPayload?: never
  appTransactionPayload?: never
}

interface DecodeResultAppData extends DecodeResultGeneric {
  body: Body.responseBodyV2DecodedAppData
  transactionPayload?: never
  pendingRenewalInfoPayload?: never

  /**
   * The decoded app transaction information. Absent when the notification
   * doesn't carry signedAppTransactionInfo.
   *
   * @link https://developer.apple.com/documentation/appstoreservernotifications/jwsapptransaction
   */
  appTransactionPayload?: Body.jwsAppTransactionDecodedPayload
}

interface DecodeResultUnclaimInfo extends DecodeResultGeneric {
  body: Body.responseBodyV2DecodedUnclaimInfo
  transactionPayload?: never
  pendingRenewalInfoPayload?: never
  appTransactionPayload?: never
}

export type DecodeResult =
  | DecodeResultUnclaimInfo
  | DecodeResultData
  | DecodeResultSummary
  | DecodeResultExternalPurchaseToken
  | DecodeResultAppData

export const isUnclaimInfoNotification = (
  result: DecodeResult,
): result is DecodeResultUnclaimInfo => !!result.body.unclaimInfo

export const isDataNotification = (result: DecodeResult): result is DecodeResultData =>
  !!result.body.data

export const isSummaryNotification = (result: DecodeResult): result is DecodeResultSummary =>
  !!result.body.summary

export const isExternalPurchaseTokenNotification = (
  result: DecodeResult,
): result is DecodeResultExternalPurchaseToken => !!result.body.externalPurchaseToken

export const isAppDataNotification = (result: DecodeResult): result is DecodeResultAppData =>
  !!result.body.appData

/**
 * Verify the notification and each signed payload that it contains.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/app-store-server-notifications-v2
 * @version 2.0+
 *
 * @param encodedBody The notification body containing the signed payload.
 * @param rootCA SHA-256 fingerprint of the expected root CA certificate. Defaults to the Apple Root CA - G3.
 *
 * @throws {CertificateVerificationError} If the signature cannot be verified.
 */
export async function decode(
  encodedBody: Body.responseBodyV2,
  rootCA?: string,
): Promise<DecodeResult> {
  const body = await verifySignedPayload<Body.responseBodyV2Decoded>(
    encodedBody.signedPayload,
    rootCA,
  )

  if (isDataNotificationBody(body)) {
    const transactionPayload = body.data.signedTransactionInfo
      ? await verifySignedPayload<Body.jwsTransactionDecodedPayload>(
          body.data.signedTransactionInfo,
          rootCA,
        )
      : undefined

    const pendingRenewalInfoPayload = body.data.signedRenewalInfo
      ? await verifySignedPayload<Body.jwsRenewalInfoDecodedPayload>(
          body.data.signedRenewalInfo,
          rootCA,
        )
      : undefined

    return { body, transactionPayload, pendingRenewalInfoPayload }
  }

  if (isAppDataNotificationBody(body)) {
    if (body.appData.signedAppTransactionInfo) {
      const appTransactionPayload = await verifySignedPayload<Body.jwsAppTransactionDecodedPayload>(
        body.appData.signedAppTransactionInfo,
        rootCA,
      )
      return { body, appTransactionPayload }
    }

    return { body }
  }

  if (isSummaryNotificationBody(body)) {
    return { body }
  }

  if (isExternalPurchaseTokenNotificationBody(body)) {
    return { body }
  }

  if (body.unclaimInfo) return { body }

  // Exhaustiveness check: adding a new variant to Body.responseBodyV2Decoded must fail
  // compilation here until decode() handles it. At runtime an unrecognized payload
  // (a variant newer than this library) is still returned for the caller to inspect.
  const unhandled: never = body
  return { body: unhandled }
}
