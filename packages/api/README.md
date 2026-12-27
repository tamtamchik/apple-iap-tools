# App Store Server API

Request the transaction history, manage subscriptions and seats, or check webhook delivery. The client uses the sandbox by default. Requires Node.js 22.10 or later.

```ts
import { Service } from '@tamtamchik/app-store-server-api'

const client = new Service(privateKey, keyId, issuerId, bundleId)
const status = await client.getAllSubscriptionStatuses(transactionId)
```

See the [workspace guide](https://github.com/tamtamchik/app-store-server-tools#readme) for setup and migration from V1.

[MIT](LICENSE)
