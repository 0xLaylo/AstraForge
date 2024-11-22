/**
 * Agent Manager - Handles agent lifecycle
 */

import { Agent, AgentContext } from './index';
import { AgentRuntime } from './agent';
import { EventBus } from './event-bus';

export class AgentManager {
  private runtimes: Map<string, AgentRuntime> = new Map();
  private eventBus: EventBus;

  constructor(eventBus: EventBus) {
    this.eventBus = eventBus;
  }

  createRuntime(agent: Agent, context: AgentContext): AgentRuntime {
    const runtime = new AgentRuntime(agent, context);
    this.runtimes.set(agent.id, runtime);
    this.eventBus.emit('agent:created', { agentId: agent.id });
    return runtime;
  }

  getRuntime(agentId: string): AgentRuntime | undefined {
    return this.runtimes.get(agentId);
  }

  destroyRuntime(agentId: string): boolean {
    const removed = this.runtimes.delete(agentId);
    if (removed) {
      this.eventBus.emit('agent:destroyed', { agentId });
    }
    return removed;
  }
}

