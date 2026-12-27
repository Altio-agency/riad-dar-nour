'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useBooking } from '@/components/providers/BookingProvider';
import type { BookingPanelProps } from './BookingPanel';

const BookingPanel = dynamic(() => import('./BookingPanel').then((file) => file.BookingPanel), { ssr: false });

/** Downloads the booking panel the first time a guest opens it. */
export function LazyBookingPanel(props: BookingPanelProps) {
  const { isOpen } = useBooking();
  const [wanted, setWanted] = useState(false);
  if (isOpen && !wanted) setWanted(true);
  return wanted ? <BookingPanel {...props} /> : null;
}
