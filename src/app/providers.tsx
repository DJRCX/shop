'use client';

import { useEffect } from 'react';
import { initializeDB } from '@/lib/db';

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Initialize the local database on mount
    initializeDB();
  }, []);

  return <>{children}</>;
}
