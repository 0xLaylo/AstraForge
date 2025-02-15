'use client';

import { useState } from 'react';

export function Settings() {
  const [apiKey, setApiKey] = useState('');

  return (
    <div>
      <h2>Settings</h2>
      <input
        type="password"
        placeholder="API Key"
        value={apiKey}
        onChange={(e) => setApiKey(e.target.value)}
      />
    </div>
  );
}

