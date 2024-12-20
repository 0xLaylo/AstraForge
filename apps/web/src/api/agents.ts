/**
 * API client for agents
 */

export interface Agent {
  id: string;
  name: string;
  status: string;
}

export async function fetchAgents(): Promise<Agent[]> {
  const response = await fetch('/api/agents');
  return await response.json();
}

export async function createAgent(agent: Partial<Agent>): Promise<Agent> {
  const response = await fetch('/api/agents', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(agent),
  });
  return await response.json();
}

