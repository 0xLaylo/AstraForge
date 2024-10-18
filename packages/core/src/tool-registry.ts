/**
 * Tool Registry - Manages available tools for agents
 */

export interface Tool {
  id: string;
  name: string;
  description: string;
  parameters: Record<string, unknown>;
}

export class ToolRegistry {
  private tools: Map<string, Tool> = new Map();

  register(tool: Tool): void {
    this.tools.set(tool.id, tool);
  }

  get(id: string): Tool | undefined {
    return this.tools.get(id);
  }

  list(): Tool[] {
    return Array.from(this.tools.values());
  }

  unregister(id: string): boolean {
    return this.tools.delete(id);
  }
}

