'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from 'react';
import type { ThemeMode } from '@/config/theme.config';
import { useMediaQuery, useMounted, usePersistentState } from '@/lib/hooks';
import { THEME_STORAGE_KEY } from '@/lib/theme';

interface ThemeContextValue {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

type Choice = ThemeMode | 'system';
const isChoice = (value: string | null): value is Choice => value === 'light' || value === 'evening';

export interface ThemeProviderProps {
  children: ReactNode;
}

/** Daylight / evening mode. themeInitScript sets the first value before paint. */
export function ThemeProvider({ children }: ThemeProviderProps) {
  const [choice, setChoice] = usePersistentState<Choice>(THEME_STORAGE_KEY, 'system', isChoice);
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  const mounted = useMounted();
  const mode: ThemeMode = choice === 'system' ? (prefersDark ? 'evening' : 'light') : choice;

  useEffect(() => {
    if (mounted) document.documentElement.classList.toggle('dark', mode === 'evening');
  }, [mode, mounted]);

  const setMode = useCallback((next: ThemeMode) => setChoice(next), [setChoice]);
  const value = useMemo(
    () => ({ mode, setMode, toggle: () => setMode(mode === 'evening' ? 'light' : 'evening') }),
    [mode, setMode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (ctx) return ctx;
  return { mode: 'light', setMode: () => undefined, toggle: () => undefined };
}
