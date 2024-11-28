'use client';

import { useState } from 'react';

interface Tool {
  id: string;
  name: string;
  description: string;
}

export function ToolList() {
  const [tools, setTools] = useState<Tool[]>([]);

  return (
    <div>
      <h2>Available Tools</h2>
      <ul>
        {tools.map(tool => (
          <li key={tool.id}>
            <strong>{tool.name}</strong>: {tool.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

