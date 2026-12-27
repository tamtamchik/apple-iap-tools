import type * as Body from '../body'
import type * as Transaction from '../transaction'

/**
 * The number of seats and the identifiers of active seat claims.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/getseatinforesponse
 * @version 1.23+
 */
export interface GetSeatInfoResponse {
  availableSeatCount?: availableSeatCount
  totalSeatCount?: totalSeatCount
  assignedSeatClaimIds?: seatClaimId[]
}

/**
 * Reuse the request identifier if you retry the same claim.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/claimseatrequest
 * @version 1.23+
 */
export interface ClaimSeatRequest {
  requestIdentifier: Body.requestIdentifier
  appTransactionId?: Transaction.appTransactionId
}

/**
 * The identifier of the new seat claim.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/claimseatresponse
 * @version 1.23+
 */
export interface ClaimSeatResponse {
  seatClaimId?: seatClaimId
}

/**
 * The app transaction of the customer who will use this seat.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/associateseatrequest
 * @version 1.23+
 */
export interface AssociateSeatRequest {
  appTransactionId: Transaction.appTransactionId
}

/**
 * The UUID of the seat claim. Use it to associate or release the seat.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/seatclaimid
 * @version 1.23+
 */
export type seatClaimId = string

/**
 * The number of seats that remain available.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/availableseatcount
 * @version 1.23+
 */
export type availableSeatCount = number

/**
 * The number of seats in the subscription.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/totalseatcount
 * @version 1.23+
 */
export type totalSeatCount = number
