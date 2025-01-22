'use client';

import { AgentList } from './AgentList';
import { ToolList } from './ToolList';
import { MCPStatus } from './MCPStatus';

export function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <MCPStatus />
      <AgentList />
      <ToolList />
    </div>
  );
}

