'use client';

export function MCPStatus() {
  const [connected, setConnected] = useState(false);

  return (
    <div>
      <span>MCP Status: </span>
      <span style={{ color: connected ? 'green' : 'red' }}>
        {connected ? 'Connected' : 'Disconnected'}
      </span>
    </div>
  );
}

