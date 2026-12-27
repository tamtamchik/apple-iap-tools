import {
  AppleClient,
  buildQuery,
  pathSegment,
  ServiceEnvironment,
} from '@tamtamchik/app-store-server-core'
import type { Body, Requests } from '@tamtamchik/app-store-server-types'

export class Service extends AppleClient {
  /**
   * Link a claimed seat to an app transaction.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/associate-seat
   * @version 1.23+
   */
  async associateSeat(
    originalTransactionId: string,
    seatClaimId: string,
    body: Requests.AssociateSeatRequest,
  ): Promise<void> {
    return this.request<void>(
      'POST',
      `groups/v1/transactions/${pathSegment(originalTransactionId)}/seats/${pathSegment(seatClaimId)}/associate`,
      body,
      'empty',
    )
  }

  /**
   * Reserve a seat. Reuse the request identifier if you retry the request.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/claim-seat
   * @version 1.23+
   */
  async claimSeat(
    originalTransactionId: string,
    body: Requests.ClaimSeatRequest,
  ): Promise<Requests.ClaimSeatResponse> {
    return this.request<Requests.ClaimSeatResponse>(
      'POST',
      `groups/v1/transactions/${pathSegment(originalTransactionId)}/seats`,
      body,
    )
  }

  /**
   * Extend renewal dates for all active subscribers to a product.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/extend-subscription-renewal-dates-for-all-active-subscribers
   * @version 1.7+
   */
  async extendSubscriptionRenewalDatesForAllActiveSubscribers(
    body: Requests.MassExtendRenewalDateRequest,
  ): Promise<Requests.MassExtendRenewalDateResponse> {
    return this.request<Requests.MassExtendRenewalDateResponse>(
      'POST',
      'inApps/v1/subscriptions/extend/mass',
      body,
    )
  }

  /**
   * Extend the renewal date of one subscription.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/extend-a-subscription-renewal-date
   * @version 1.1+
   */
  async extendASubscriptionRenewalDate(
    originalTransactionId: string,
    body: Requests.ExtendRenewalDateRequest,
  ): Promise<Requests.ExtendRenewalDateResponse> {
    return this.request<Requests.ExtendRenewalDateResponse>(
      'PUT',
      `inApps/v1/subscriptions/extend/${pathSegment(originalTransactionId)}`,
      body,
    )
  }

  /**
   * Finish the transaction after the app delivers the purchase.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/finish-transaction
   * @version 1.20+
   */
  async finishTransaction(transactionId: string): Promise<void> {
    return this.request<void>(
      'POST',
      `inApps/v1/transactions/${pathSegment(transactionId)}/finish`,
      undefined,
      'empty',
    )
  }

  /**
   * Get the status of each subscription in the app.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/get-all-subscription-statuses
   * @version 1.0+
   */
  async getAllSubscriptionStatuses(
    anyTransactionId: string,
    statuses?: Body.status[],
  ): Promise<Requests.StatusResponse> {
    return this.request<Requests.StatusResponse>(
      'GET',
      `inApps/v1/subscriptions/${pathSegment(anyTransactionId)}${buildQuery({ status: statuses?.map(String) })}`,
    )
  }

  /**
   * Get the signed transaction for the app download.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/get-app-transaction-info
   * @version 1.17+
   */
  async getAppTransactionInfo(
    anyTransactionId: string,
  ): Promise<Requests.AppTransactionInfoResponse> {
    return this.request<Requests.AppTransactionInfoResponse>(
      'GET',
      `inApps/v1/transactions/appTransactions/${pathSegment(anyTransactionId)}`,
    )
  }

  /**
   * List the groups and roles for a customer.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/get-customer-groups
   * @version 1.22+
   */
  async getCustomerGroups(anyTransactionId: string): Promise<Requests.GetCustomerGroupsResponse> {
    return this.request<Requests.GetCustomerGroupsResponse>(
      'GET',
      `groups/v1/currentGroups/${pathSegment(anyTransactionId)}`,
    )
  }

  /**
   * Use the pagination token from the previous page. The limit is 100 members.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/get-group-members
   * @version 1.22+
   */
  async getGroupMembers(
    groupId: string,
    params: Requests.GroupMembersQuery = {},
  ): Promise<Requests.GetGroupMembersResponse> {
    return this.request<Requests.GetGroupMembersResponse>(
      'GET',
      `groups/v1/group/${pathSegment(groupId)}${buildQuery(params)}`,
    )
  }

  /**
   * Use the same filters for all pages of a request.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/get-notification-history
   * @version 1.5+
   */
  async getNotificationHistory(
    body: Requests.NotificationHistoryRequest,
    paginationToken?: string,
  ): Promise<Requests.NotificationHistoryResponse> {
    return this.request<Requests.NotificationHistoryResponse>(
      'POST',
      `inApps/v1/notifications/history${buildQuery({ paginationToken })}`,
      body,
    )
  }

  /**
   * Get one page of refunds for a customer.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/get-refund-history
   * @version 1.6+
   */
  async getRefundHistory(
    anyTransactionId: string,
    revision?: string,
  ): Promise<Requests.RefundHistoryResponse> {
    return this.request<Requests.RefundHistoryResponse>(
      'GET',
      `inApps/v2/refund/lookup/${pathSegment(anyTransactionId)}${buildQuery({ revision })}`,
    )
  }

  /**
   * Get one page of refunds for a customer.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/get-refund-history-v1
   * @version 1.1+
   * @deprecated Use getRefundHistory instead.
   */
  async getRefundHistoryV1(originalTransactionId: string): Promise<Requests.RefundLookupResponse> {
    return this.request<Requests.RefundLookupResponse>(
      'GET',
      `inApps/v1/refund/lookup/${pathSegment(originalTransactionId)}`,
    )
  }

  /**
   * Get the seat count and the identifiers of assigned seats.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/get-seat-info
   * @version 1.23+
   */
  async getSeatInfo(originalTransactionId: string): Promise<Requests.GetSeatInfoResponse> {
    return this.request<Requests.GetSeatInfoResponse>(
      'GET',
      `groups/v1/transactions/${pathSegment(originalTransactionId)}/seats`,
    )
  }

  /**
   * Check the status of an extension request.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/get-status-of-subscription-renewal-date-extensions
   * @version 1.7+
   */
  async getStatusOfSubscriptionRenewalDateExtensions(
    productId: string,
    requestIdentifier: string,
  ): Promise<Requests.MassExtendRenewalDateStatusResponse> {
    return this.request<Requests.MassExtendRenewalDateStatusResponse>(
      'GET',
      `inApps/v1/subscriptions/extend/mass/${pathSegment(productId)}/${pathSegment(requestIdentifier)}`,
    )
  }

  /**
   * Check the delivery attempts for a test notification.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/get-test-notification-status
   * @version 1.5+
   */
  async getTestNotificationStatus(
    testNotificationToken: string,
  ): Promise<Requests.CheckTestNotificationResponse> {
    return this.request<Requests.CheckTestNotificationResponse>(
      'GET',
      `inApps/v1/notifications/test/${pathSegment(testNotificationToken)}`,
    )
  }

  /**
   * Pass the revision from the previous page to request the next page.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/get-transaction-history
   * @version 1.12+
   */
  async getTransactionHistory(
    anyTransactionId: string,
    params: Requests.HistoryQuery = {},
  ): Promise<Requests.HistoryResponse> {
    return this.request<Requests.HistoryResponse>(
      'GET',
      `inApps/v2/history/${pathSegment(anyTransactionId)}${buildQuery(params)}`,
    )
  }

  /**
   * Pass the revision from the previous page to request the next page.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/get-transaction-history-v1
   * @version 1.0+
   * @deprecated Use getTransactionHistory instead.
   */
  async getTransactionHistoryV1(
    anyTransactionId: string,
    params: Requests.HistoryQuery = {},
  ): Promise<Requests.HistoryResponse> {
    return this.request<Requests.HistoryResponse>(
      'GET',
      `inApps/v1/history/${pathSegment(anyTransactionId)}${buildQuery(params)}`,
    )
  }

  /**
   * Get a signed transaction by its current or original identifier.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/get-transaction-info
   * @version 1.8+
   */
  async getTransactionInfo(transactionId: string): Promise<Requests.TransactionInfoResponse> {
    return this.request<Requests.TransactionInfoResponse>(
      'GET',
      `inApps/v1/transactions/${pathSegment(transactionId)}`,
    )
  }

  /**
   * Use this method only in production.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/look-up-order-id
   * @version 1.1+
   */
  async lookUpOrderId(orderId: string): Promise<Requests.OrderLookupResponse> {
    if (this.environment !== ServiceEnvironment.Production)
      throw new Error('Order lookup requires production.')
    return this.request<Requests.OrderLookupResponse>(
      'GET',
      `inApps/v1/lookup/${pathSegment(orderId)}`,
    )
  }

  /**
   * Ask Apple to send a TEST notification.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/request-a-test-notification
   * @version 1.5+
   */
  async requestTestNotification(): Promise<Requests.SendTestNotificationResponse> {
    return this.request<Requests.SendTestNotificationResponse>(
      'POST',
      'inApps/v1/notifications/test',
    )
  }

  /**
   * Send consumption data only with the customer’s consent.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/send-consumption-information
   * @version 1.19+
   */
  async sendConsumptionInformation(
    transactionId: string,
    body: Requests.ConsumptionRequest,
  ): Promise<void> {
    return this.request<void>(
      'PUT',
      `inApps/v2/transactions/consumption/${pathSegment(transactionId)}`,
      body,
      'empty',
    )
  }

  /**
   * Send consumption data only with the customer’s consent.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/send-consumption-information-v1
   * @version 1.0+
   */
  async sendConsumptionInformationV1(
    transactionId: string,
    body: Requests.ConsumptionRequestV1,
  ): Promise<void> {
    return this.request<void>(
      'PUT',
      `inApps/v1/transactions/consumption/${pathSegment(transactionId)}`,
      body,
      'empty',
    )
  }

  /**
   * Set the account token for a purchase.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/set-app-account-token
   * @version 1.16+
   */
  async setAppAccountToken(
    originalTransactionId: string,
    body: Requests.UpdateAppAccountTokenRequest,
  ): Promise<void> {
    return this.request<void>(
      'PUT',
      `inApps/v1/transactions/${pathSegment(originalTransactionId)}/appAccountToken`,
      body,
      'empty',
    )
  }

  /**
   * Release the seat with the specified claim identifier.
   *
   * @link https://developer.apple.com/documentation/appstoreserverapi/unclaim-seat
   * @version 1.23+
   */
  async unclaimSeat(originalTransactionId: string, seatClaimId: string): Promise<void> {
    return this.request<void>(
      'DELETE',
      `groups/v1/transactions/${pathSegment(originalTransactionId)}/seats/${pathSegment(seatClaimId)}`,
      undefined,
      'empty',
    )
  }
}
