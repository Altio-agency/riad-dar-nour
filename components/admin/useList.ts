'use client';

import { useCallback, useEffect, useState } from 'react';
import { call } from './api';

/** Loads data from the API. Call reload() after a change. */
export function useList<T>(path: string) {
  const [result, setResult] = useState<{ data: T | null; error: string }>({ data: null, error: '' });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let current = true;
    call<T>(path).then(
      (data) => current && setResult({ data, error: '' }),
      (error: Error) => current && setResult({ data: null, error: error.message }),
    );
    return () => {
      current = false;
    };
  }, [path, version]);

  return { ...result, reload: useCallback(() => setVersion((value) => value + 1), []) };
}
