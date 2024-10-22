'use client';

import { useState, useEffect } from 'react';

interface Agent {
  id: string;
  name: string;
  status: 'active' | 'idle' | 'error';
}

export function AgentList() {
  const [agents, setAgents] = useState<Agent[]>([]);

  useEffect(() => {
    // Fetch agents from API
    setAgents([
      { id: '1', name: 'Agent 1', status: 'active' },
      { id: '2', name: 'Agent 2', status: 'idle' },
    ]);
  }, []);

  return (
    <div>
      <h2>Agents</h2>
      <ul>
        {agents.map(agent => (
          <li key={agent.id}>
            {agent.name} - {agent.status}
          </li>
        ))}
      </ul>
    </div>
  );
}

