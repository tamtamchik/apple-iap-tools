# App Store Server Notifications V2

Verify signed notifications and nested transactions. Check the bundle ID and environment before you change access. Requires Node.js 22.10 or later.

```ts
import { decode, isDataNotification } from '@tamtamchik/app-store-server-notifications'

const event = await decode(request.body)
if (isDataNotification(event)) {
  const transaction = event.transactionPayload
  console.log(transaction?.productId)
}
```

See the [workspace guide](https://github.com/tamtamchik/app-store-server-tools#readme) for setup and migration from V1.

[MIT](LICENSE)
