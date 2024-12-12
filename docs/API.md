# AstraForge API Reference

## AgentOrchestrator

### Methods

#### `registerAgent(agent: Agent): void`
Register a new agent with the orchestrator.

#### `getAgent(id: string): Agent | undefined`
Retrieve an agent by ID.

#### `getContext(agentId: string): AgentContext | undefined`
Get the context for an agent.

## MCPClient

### Methods

#### `connect(serverUrl: string): Promise<void>`
Connect to an MCP server.

#### `listTools(): Promise<string[]>`
List available tools from the MCP server.

#### `callTool(name: string, args: Record<string, unknown>): Promise<unknown>`
Call a tool on the MCP server.

