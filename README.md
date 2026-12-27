# App Store Server Tools

Use this TypeScript workspace to verify App Store Server Notifications V2, call the App Store Server API and configure retention messages.

## Packages

All packages use the `@tamtamchik` scope. The clients require Node.js 22.12 or later. Each package supports ES modules and CommonJS.

| Package | Use |
| --- | --- |
| [app-store-server-tools](packages/tools/README.md) | Import all three services, the shared types and the legacy helpers. |
| [app-store-server-types](packages/types/README.md) | Use TypeScript declarations and enums without runtime dependencies. |
| [apple-iap-tools](packages/compat/README.md) | Keep the old import path. This package re-exports `app-store-server-tools`. |

## Install

```sh
npm install @tamtamchik/app-store-server-tools
```

For types only, install `@tamtamchik/app-store-server-types`.

## Run the workspace

GitHub Actions runs these checks on every push and pull request. To run the same checks locally, use Node.js 24.

1. Install the locked dependencies with `npm ci`.
2. Run `npm run lint` to check the code with Biome.
3. Run `npm run build` to build the ESM and CommonJS packages.
4. Run `npm run typecheck` to check the TypeScript sources, tests and configuration files.
5. Run `npm run test:coverage` to run the tests and check coverage.
6. Run `npm run test:packages` to verify both module formats and their declarations in separate test projects.

The package check downloads external dependencies from npm if they are missing from your cache. It does not publish packages.

Vitest requires 100% coverage of lines, branches, functions and statements in each TypeScript file under `packages/*/src`.
The archive check also tests the compatibility package. The checks require no Apple credentials.

For a separate test run, use `npm test`. The coverage run also creates `coverage/index.html`.
Run `npm run docs` to build the API reference in `docs/index.html`.

## Format and check changes

Biome checks the code, formatting and import order.

- Run `npm run lint` to check all three without edits. Warnings and errors fail the check.
- Run `npm run format` to format files, sort imports and apply safe fixes.

Keep imports with side effects in their original order. Biome groups the other imports by source.

1. Node.js modules
2. External packages
3. Packages in the `@tamtamchik` scope
4. Relative imports

Use `import type` and `export type` for types. Use `T[]` for arrays. Biome allows CommonJS syntax in the compatibility entry point at `packages/compat/index.js`.

The formatter uses two spaces, single quotes and a line width of 100 characters. It skips build output, generated documentation, Apple snapshots and the npm lockfile.

## Module formats

Each package exports both formats from the same package name. Node.js selects the entry point.

| Consumer | JavaScript | TypeScript declarations |
| --- | --- | --- |
| ES modules (`import`) | `index.mjs` | `index.d.mts` |
| CommonJS (`require`) | `index.js` | `index.d.ts` |

`npm run test:packages` checks both entry points in each archive. It also checks TypeScript consumers with `.mts` and `.cts` files. Run `npm run build` first.

## Move a webhook from V1 to V2

1. Create a separate HTTPS endpoint for V2 notifications.
2. Select Version 2 for the sandbox URL in App Store Connect.
3. Send a test with `service.requestTestNotification()`.
4. Check delivery with `service.getTestNotificationStatus(testNotificationToken)`.
5. Test purchase and renewal events in the sandbox. A TEST event can omit transaction data.
6. Select Version 2 for the production URL after the sandbox checks pass.

Apple describes these settings in [Enabling App Store Server Notifications](https://developer.apple.com/documentation/appstoreservernotifications/enabling-app-store-server-notifications).

| V1 input or event | V2 equivalent |
| --- | --- |
| JSON with `notification_type` | Verify `signedPayload`, then read `body.notificationType` and `body.subtype`. |
| `unified_receipt.latest_receipt_info` | Read `transactionPayload` when present. Request transaction history for older purchases. |
| `unified_receipt.pending_renewal_info` | Read `pendingRenewalInfoPayload` when present. |
| `INITIAL_BUY` | `SUBSCRIBED` with `INITIAL_BUY` |
| `DID_RECOVER` | `DID_RENEW` with `BILLING_RECOVERY` |
| `DID_RENEW` | Check `DID_RENEW` and its subtype. |
| `DID_FAIL_TO_RENEW` | Check `DID_FAIL_TO_RENEW` and the grace period. |

The old helpers and V1 declarations remain available through both import paths. Changing the package name does not change the webhook format in App Store Connect.

## Verify a notification

Apple sends a JSON object with a `signedPayload` string. The decoder verifies its signature and certificate chain. It also verifies any signed transaction and renewal data.

Check the app and environment before you change access. A valid signature alone does not identify your app. Use `notificationUUID` to detect duplicate deliveries.

```ts
import { ServerNotificationsV2 as SNS } from '@tamtamchik/app-store-server-tools'

async function handlePurchase(body: SNS.Body.responseBodyV2) {
  const event = await SNS.decode(body)
  if (!SNS.isDataNotification(event)) return

  const { bundleId, appAppleId, environment } = event.body.data
  if (bundleId !== 'com.example.app' || appAppleId !== 123 || environment !== 'Production') {
    throw new Error('Unexpected app or environment.')
  }

  if (event.body.notificationType === SNS.Body.notificationType.DID_RENEW) {
    return event.transactionPayload?.originalTransactionId
  }
}
```

Return the HTTP status that tells Apple whether to send the notification again. Apple retries after any status other than 2xx.

```ts
import { CertificateVerificationError } from '@tamtamchik/app-store-server-tools'

app.post('/apple/notifications', async (req, res) => {
  try {
    await handlePurchase(req.body)
    res.sendStatus(200)
  } catch (error) {
    // 401: the signature or certificate chain is not valid. 500: your handler failed.
    res.sendStatus(error instanceof CertificateVerificationError ? 401 : 500)
  }
})
```

Apple marks the fields in its payloads and API responses as optional, so the types do too. Check each field before you use it.

The first example handles production purchase events only. Use the guard for each payload you process.

| Guard | Available data |
| --- | --- |
| `isDataNotification` | `body.data` and optional transaction and renewal payloads |
| `isAppDataNotification` | `body.appData` and optional `appTransactionPayload` |
| `isSummaryNotification` | `body.summary` for a mass extension |
| `isExternalPurchaseTokenNotification` | `body.externalPurchaseToken` |
| `isUnclaimInfoNotification` | `body.unclaimInfo.unclaimSeatIds` for seat claims that Apple released |

## Call the Server API

Use an In-App Purchase key from App Store Connect. Keep its private key on your server. Pass the PEM contents of the `.p8` file to the constructor. The client uses the sandbox by default.

```ts
import { ServerAPI, verifySignedPayload } from '@tamtamchik/app-store-server-tools'
import type { Body } from '@tamtamchik/app-store-server-types'

const service = new ServerAPI.Service(privateKey, keyId, issuerId, bundleId)
const page = await service.getTransactionHistory(transactionId, { sort: 'ASCENDING' })
for (const token of page.signedTransactions ?? []) {
  const transaction = await verifySignedPayload<Body.jwsTransactionDecodedPayload>(token)
  console.log(transaction.productId)
}
```

If `page.hasMore` is true, pass `page.revision` with the same filters to get the next page. For production, pass `ServerAPI.ServiceEnvironment.Production` as the fifth constructor argument.

Order lookup requires production. The client rejects this call in the sandbox before it sends a request.

An HTTP 401 response raises `InvalidAuthorizationError`. A structured Apple error raises `ServerAPIError`. Inspect `errorCode`, `isRetryable`, `isRateLimitExceeded` and `retryAfter`. `retryAfter` is a UNIX time in milliseconds, not a delay. An unrecognized response raises `Error`.

## Retention Messaging

Use a separate service instance with the same credentials. The performance test endpoints require the sandbox.

```ts
import { RetentionMessaging } from '@tamtamchik/app-store-server-tools'

const messages = new RetentionMessaging.Service(privateKey, keyId, issuerId, bundleId)
const list = await messages.getMessageList()
const request = await RetentionMessaging.decode(requestBody)
```

Check `request.appAppleId` and `request.environment` before you select a message. Return one [response variant](https://developer.apple.com/documentation/retentionmessaging/realtimeresponsebody) for the product and locale. Use only approved messages and images.

## Check Apple coverage

The reference data reflects the Apple documentation from December 16, 2026.

| Service | Coverage | Apple reference |
| --- | --- | --- |
| Notifications V2 | 2.26, five payload variants | [Changelog](https://developer.apple.com/documentation/appstoreservernotifications/app-store-server-notifications-changelog) |
| Server API | 1.26, 24 endpoints including two deprecated versions | [Changelog](https://developer.apple.com/documentation/appstoreserverapi/app-store-server-api-changelog) |
| Retention Messaging | 1.7, 14 endpoints | [Changelog](https://developer.apple.com/documentation/retentionmessaging/retention-messaging-changelog) |

The version in a V2 notification can still be `2.0`. The reference version identifies the available fields. It is independent of the npm package version.

- `npm test` compares the built declarations and HTTP requests with the snapshots in `test/schemas`.
- `npm run check:apple` reads public DocC JSON from Apple. It prints differences and exits with a nonzero status on a mismatch or download error. It leaves local files unchanged.

Apple can change its documentation format. Check the original page and changelog before you edit a snapshot. Use `@link` for the source and `@version` for availability. Use `@since` for a dated addition to an enum. A changelog date can differ from the availability of the parent type.

## Release

Publish `packages/types`, then `packages/tools`, then `packages/compat`. Use `--tag beta` for prereleases, so that `latest` stays on the stable version.

The workspace overrides TypeDoc's `minimatch` dependency because version 10 has a security advisory. When you upgrade TypeDoc, check whether it still needs the override.

## License

[MIT](LICENSE)
