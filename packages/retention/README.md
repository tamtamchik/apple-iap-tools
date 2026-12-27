# App Store Retention Messaging

Manage approved messages and images. Verify signed requests before you choose a response. Run performance tests in the sandbox. Requires Node.js 22.10 or later.

```ts
import { Service, decode } from '@tamtamchik/app-store-retention-messaging'

const client = new Service(privateKey, keyId, issuerId, bundleId)
const messages = await client.getMessageList()
const request = await decode(body)
```

See the [workspace guide](https://github.com/tamtamchik/app-store-server-tools#readme) for setup and migration from V1.

[MIT](LICENSE)
