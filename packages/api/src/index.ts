/**
 * Manage purchases, subscriptions and seat assignments.
 *
 * @module App Store Server API
 */

export type { ServerAPIErrorResponse } from '@tamtamchik/app-store-server-core'
export {
  InvalidAuthorizationError,
  ServerAPIError,
  ServiceEnvironment,
} from '@tamtamchik/app-store-server-core'
export { Body, ErrorCode, Requests, Transaction } from '@tamtamchik/app-store-server-types'

export { Service } from './Service'
