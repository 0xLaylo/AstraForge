'use client';

import { useState, useEffect } from 'react';

export function useTools() {
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setTools([]);
      setLoading(false);
    }, 1000);
  }, []);

  return { tools, loading };
}

