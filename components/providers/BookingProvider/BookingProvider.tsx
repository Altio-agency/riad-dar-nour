'use client';

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { BookingRequest } from '@/types';

interface BookingContextValue {
  request: BookingRequest;
  setRequest: (update: Partial<BookingRequest>) => void;
  isOpen: boolean;
  /** Opens the BookingPanel, optionally merging in dates, guests or a room. */
  open: (update?: Partial<BookingRequest>) => void;
  close: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export const defaultBookingRequest: BookingRequest = {
  checkIn: null,
  checkOut: null,
  adults: 2,
  children: 0,
};

export interface BookingProviderProps {
  children: ReactNode;
}

/** Shares the guest's dates and party size between BookingBar, StickyMobileBookingBar and BookingPanel. */
export function BookingProvider({ children }: BookingProviderProps) {
  const [request, setRequestState] = useState<BookingRequest>(defaultBookingRequest);
  const [isOpen, setIsOpen] = useState(false);

  const setRequest = useCallback((update: Partial<BookingRequest>) => {
    setRequestState((prev) => ({ ...prev, ...update }));
  }, []);

  const open = useCallback(
    (update?: Partial<BookingRequest>) => {
      if (update) setRequest(update);
      setIsOpen(true);
    },
    [setRequest],
  );

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ request, setRequest, isOpen, open, close }),
    [request, setRequest, isOpen, open, close],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

/** Falls back to local state so booking components also work without the provider. */
export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  const [local, setLocal] = useState<BookingRequest>(defaultBookingRequest);
  if (ctx) return ctx;
  return {
    request: local,
    setRequest: (update) => setLocal((prev) => ({ ...prev, ...update })),
    isOpen: false,
    open: () => undefined,
    close: () => undefined,
  };
}
