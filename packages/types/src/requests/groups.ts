import type * as Transaction from '../transaction'
import type { paginationToken } from './notificationHistory'
import type { hasMore } from './transactions'

/**
 * The groups that the customer belongs to.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/getcustomergroupsresponse
 * @version 1.22+
 */
export interface GetCustomerGroupsResponse {
  groups?: GroupEntry[]
}

/**
 * One page of members of a group.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/getgroupmembersresponse
 * @version 1.22+
 */
export interface GetGroupMembersResponse {
  members?: GroupMemberEntry[]
  paginationToken?: paginationToken
  hasMore?: hasMore
}

/**
 * The group and the roles that the customer has for its products.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/groupentry
 * @version 1.22+
 */
export interface GroupEntry {
  groupId?: groupId
  groupType?: groupType
  roles?: RoleEntry[]
}

/**
 * One group member and the identifier of their app download.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/groupmemberentry
 * @version 1.22+
 */
export interface GroupMemberEntry {
  appTransactionId?: Transaction.appTransactionId
}

/**
 * The role of the customer for a specific product.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/roleentry
 * @version 1.22+
 */
export interface RoleEntry {
  productId?: Transaction.productId
  role?: role
}

/**
 * The permissions of the group member.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/role
 * @version 1.22+
 */
export enum role {
  NONE = 'NONE',
  ADMIN = 'ADMIN',
}

/**
 * Identifies an organization or a consumer group.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/grouptype
 * @version 1.22+
 */
export enum groupType {
  ORGANIZATION = 'ORGANIZATION',
  CONSUMER = 'CONSUMER',
}

/**
 * Use this identifier to request the members of a group.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/groupid
 * @version 1.22+
 */
export type groupId = string

/**
 * The maximum number of group members per page. Apple permits up to 100.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/limit
 * @version 1.22+
 */
export type limit = number

/**
 * Supply the token from the previous page to request the next group members.
 *
 * @link https://developer.apple.com/documentation/appstoreserverapi/get-group-members
 * @version 1.22+
 */
export type GroupMembersQuery = {
  paginationToken?: paginationToken
  limit?: limit
}
