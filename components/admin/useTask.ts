'use client';

import { useCallback, useState } from 'react';

/** Runs one action at a time and keeps its message. */
export function useTask() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ text: string; bad: boolean } | null>(null);

  const run = useCallback(async (action: () => Promise<unknown>, done = '') => {
    setBusy(true);
    setMessage(null);
    try {
      await action();
      if (done) setMessage({ text: done, bad: false });
      return true;
    } catch (error) {
      setMessage({ text: (error as Error).message, bad: true });
      return false;
    } finally {
      setBusy(false);
    }
  }, []);

  return { busy, message, run };
}
