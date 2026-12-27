# App Store Server Core

The service packages share this HTTP client and JWS verifier. The verifier checks the certificate chain and signature. The generic parameter describes the expected payload. It does not validate its fields. Requires Node.js 22.10 or later.

```ts
import { verifySignedPayload } from '@tamtamchik/app-store-server-core'

const payload = await verifySignedPayload<{ transactionId?: string }>(signedTransactionInfo)
```

See the [workspace guide](https://github.com/tamtamchik/app-store-server-tools#readme) for setup and migration from V1.

[MIT](LICENSE)
