'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { usePersistentState } from '@/lib/hooks';
import { BASE_CURRENCY, isCurrency } from '@/lib/currency';
import type { CurrencyCode } from '@/types';

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export interface CurrencyProviderProps {
  children: ReactNode;
  initialCurrency?: CurrencyCode;
}

/** Display currency for prices. Rates live in site.config.ts. */
export function CurrencyProvider({ children, initialCurrency = BASE_CURRENCY }: CurrencyProviderProps) {
  const [currency, setCurrency] = usePersistentState<CurrencyCode>('courtyard-currency', initialCurrency, isCurrency);
  return <CurrencyContext.Provider value={{ currency, setCurrency }}>{children}</CurrencyContext.Provider>;
}

export function useCurrency(): CurrencyContextValue {
  return useContext(CurrencyContext) ?? { currency: BASE_CURRENCY, setCurrency: () => undefined };
}
