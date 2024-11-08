# Getting Started with AstraForge

## Installation

```bash
git clone https://github.com/0xLaylo/AstraForge
cd AstraForge
npm install
```

## Quick Start

```typescript
import { AstraForgeClient } from '@astraforge/sdk';

const client = new AstraForgeClient();
await client.connect('mcp://localhost:8080');

const orchestrator = client.getOrchestrator();
orchestrator.registerAgent({
  id: 'my-agent',
  name: 'My Agent',
  capabilities: ['chat', 'search']
});
```

## Next Steps

- Read the [Architecture Guide](./ARCHITECTURE.md)
- Check out the [API Reference](./API.md)
- See [Examples](../examples/)

