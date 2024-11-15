/**
 * Basic agent example
 */

import { AstraForgeClient } from '../packages/sdk/src/client';
import { createAgent } from '../packages/sdk/src/index';

async function main() {
  const client = new AstraForgeClient();
  await client.connect('mcp://localhost:8080');

  const orchestrator = client.getOrchestrator();
  
  const agent = createAgent('example-1', 'Example Agent', ['chat', 'search']);
  orchestrator.registerAgent(agent);

  console.log('Agent registered:', orchestrator.getAgent('example-1'));
}

main().catch(console.error);

