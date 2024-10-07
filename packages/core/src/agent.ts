/**
 * Agent implementation
 */

import type { Agent, AgentContext } from './index';

export class AgentRuntime {
  constructor(
    private agent: Agent,
    private context: AgentContext
  ) {}

  async execute(task: string): Promise<string> {
    // Agent execution logic
    return `Agent ${this.agent.name} executed: ${task}`;
  }

  getCapabilities(): string[] {
    return this.agent.capabilities;
  }
}

