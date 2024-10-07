/**
 * AstraForge SDK - TypeScript SDK for building agents
 */

export { AgentOrchestrator, type Agent, type AgentContext } from '../core/src/index';
export { MCPClient } from '../connectors/src/mcp-client';

export function createAgent(id: string, name: string, capabilities: string[]) {
  return {
    id,
    name,
    capabilities,
  };
}

