/**
 * Multi-agent orchestration example
 */

import { AstraForgeClient } from '../packages/sdk/src/client';
import { createAgent } from '../packages/sdk/src/index';

async function main() {
  const client = new AstraForgeClient();
  await client.connect('mcp://localhost:8080');

  const orchestrator = client.getOrchestrator();
  
  // Create multiple agents
  const agent1 = createAgent('agent-1', 'Research Agent', ['search', 'analyze']);
  const agent2 = createAgent('agent-2', 'Writing Agent', ['write', 'edit']);
  
  orchestrator.registerAgent(agent1);
  orchestrator.registerAgent(agent2);

  console.log('Multi-agent system initialized');
}

main().catch(console.error);

