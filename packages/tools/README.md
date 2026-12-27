# App Store Server Tools

Use one import for the Server API, Notifications V2, Retention Messaging and shared types. The package also exports the legacy receipt helpers. Requires Node.js 22.12 or later.

```ts
import { ServerAPI, ServerNotificationsV2, RetentionMessaging } from '@tamtamchik/app-store-server-tools'

const client = new ServerAPI.Service(privateKey, keyId, issuerId, bundleId)
const messages = new RetentionMessaging.Service(privateKey, keyId, issuerId, bundleId)
const event = await ServerNotificationsV2.decode(request.body)
```

See the [workspace guide](https://github.com/tamtamchik/app-store-server-tools#readme) for setup and migration from V1.

[MIT](LICENSE)
