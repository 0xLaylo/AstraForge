/**
 * TypeScript type definitions
 */

export interface AgentConfig {
  id: string;
  name: string;
  capabilities: string[];
  memorySize?: number;
  timeout?: number;
}

export interface ToolConfig {
  id: string;
  name: string;
  description: string;
  parameters: Record<string, unknown>;
}

export interface MCPConfig {
  serverUrl: string;
  timeout?: number;
  retries?: number;
}

