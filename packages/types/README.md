# App Store Server Types

Use these TypeScript types and enums without a runtime dependency.

```ts
import type { Body, Requests, RetentionMessaging } from '@tamtamchik/app-store-server-types'

const claim: Requests.ClaimSeatRequest = { requestIdentifier: crypto.randomUUID() }
const message: RetentionMessaging.RealtimeResponseBody = { message: { messageIdentifier: id } }
const purchase: Body.jwsTransactionDecodedPayload = { productId: 'annual' }
```

See the [workspace guide](https://github.com/tamtamchik/app-store-server-tools#readme) for setup and migration from V1.

[MIT](LICENSE)
