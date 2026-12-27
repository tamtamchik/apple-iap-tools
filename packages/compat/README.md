# Apple IAP Tools

This compatibility package re-exports @tamtamchik/app-store-server-tools. Existing applications can keep the old import path. Use the new package name for new integrations. Requires Node.js 22.12 or later.

```ts
import { ServerNotificationsV2 } from '@tamtamchik/apple-iap-tools'

const event = await ServerNotificationsV2.decode(request.body)
```

See the [workspace guide](https://github.com/tamtamchik/app-store-server-tools#readme) for setup and migration from V1.

[MIT](LICENSE)
