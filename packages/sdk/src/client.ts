/**
 * AstraForge SDK Client
 */

import { AgentOrchestrator } from '../core/src/index';
import { MCPClient } from '../connectors/src/mcp-client';

export class AstraForgeClient {
  private orchestrator: AgentOrchestrator;
  private mcpClient: MCPClient;

  constructor() {
    this.orchestrator = new AgentOrchestrator();
    this.mcpClient = new MCPClient();
  }

  async connect(serverUrl: string): Promise<void> {
    await this.mcpClient.connect(serverUrl);
  }

  getOrchestrator(): AgentOrchestrator {
    return this.orchestrator;
  }
}

