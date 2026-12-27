/**
 * The customer purchased the product, received it through Family Sharing or received an assignment.
 *
 * @link https://developer.apple.com/documentation/appstoreservernotifications/inappownershiptype
 * @version 2.0+ (Notifications), 1.0+ (Server API)
 * @link https://developer.apple.com/documentation/appstoreserverapi/inappownershiptype
 */
export enum inAppOwnershipType {
  /**
   * The transaction belongs to a family member who benefits from the service.
   */
  FAMILY_SHARED = 'FAMILY_SHARED',

  /**
   * The transaction belongs to the purchaser.
   */
  PURCHASED = 'PURCHASED',

  /**
   * A group or organization assigned the subscription to this customer.
   *
   * @link https://developer.apple.com/documentation/appstoreservernotifications/inappownershiptype
   * @since 2026-09-28
   */
  ASSIGNED = 'ASSIGNED',
}
