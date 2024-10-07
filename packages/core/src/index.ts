/**
 * AstraForge Core - Multi-Agent Orchestration Engine
 */

export interface Agent {
  id: string;
  name: string;
  capabilities: string[];
}

export interface AgentContext {
  agentId: string;
  sharedMemory: Map<string, unknown>;
  toolAccess: string[];
}

export class AgentOrchestrator {
  private agents: Map<string, Agent> = new Map();
  private contexts: Map<string, AgentContext> = new Map();

  registerAgent(agent: Agent): void {
    this.agents.set(agent.id, agent);
    this.contexts.set(agent.id, {
      agentId: agent.id,
      sharedMemory: new Map(),
      toolAccess: [],
    });
  }

  getAgent(id: string): Agent | undefined {
    return this.agents.get(id);
  }

  getContext(agentId: string): AgentContext | undefined {
    return this.contexts.get(agentId);
  }

  shareMemory(agentId: string, key: string, value: unknown): void {
    const context = this.contexts.get(agentId);
    if (context) {
      context.sharedMemory.set(key, value);
    }
  }
}

