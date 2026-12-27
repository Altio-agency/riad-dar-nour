'use client';

import { useBooking } from '@/components/providers/BookingProvider';
import { Button, type ButtonProps } from '@/components/ui/Button';
import type { BookingRequest } from '@/types';

export interface BookButtonProps extends Omit<ButtonProps, 'href' | 'onClick'> {
  /** Pre-select a room or offer details when the BookingPanel opens. */
  request?: Partial<BookingRequest>;
}

/** A Button that opens the BookingPanel. Safe to drop into server components. */
export function BookButton({ request, children = 'Check availability', ...props }: BookButtonProps) {
  const { open } = useBooking();
  return (
    <Button {...props} onClick={() => open(request)}>
      {children}
    </Button>
  );
}
