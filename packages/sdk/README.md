# AstraForge SDK

TypeScript SDK for building AI agents with AstraForge.

## Installation

```bash
npm install @astraforge/sdk
```

## Usage

```typescript
import { AstraForgeClient } from '@astraforge/sdk';

const client = new AstraForgeClient();
await client.connect('mcp://localhost:8080');
```

