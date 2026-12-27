import type { bundleId, originalTransactionId } from '../transaction'
import type { environment } from './data'
import type { appAppleId } from './metadata'

/**
 * The claim identifiers that Apple released. Each value comes from a Claim Seat response.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/unclaimseatids
 * @version 2.23+
 */
export type unclaimSeatIds = string[]

/**
 * Apple released these seats in a group subscription. Remove access for the listed claims.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/unclaiminfo
 * @version 2.23+
 */
export interface unclaimInfo {
  appAppleId?: appAppleId
  bundleId?: bundleId
  environment?: environment
  originalTransactionId?: originalTransactionId
  unclaimSeatIds?: unclaimSeatIds
}
