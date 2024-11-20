'use client';

import { useState, useEffect } from 'react';

export function useAgents() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch agents
    setTimeout(() => {
      setAgents([]);
      setLoading(false);
    }, 1000);
  }, []);

  return { agents, loading };
}

