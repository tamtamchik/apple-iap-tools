/**
 * Decode signed V2 notifications.
 *
 * @module App Store Server Notifications
 */

export { Body, Transaction } from '@tamtamchik/app-store-server-types'

export type { DecodeResult } from './decode'
export {
  decode,
  isAppDataNotification,
  isDataNotification,
  isExternalPurchaseTokenNotification,
  isSummaryNotification,
  isUnclaimInfoNotification,
} from './decode'
