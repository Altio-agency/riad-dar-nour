'use client';

import { useBooking } from '@/components/providers/BookingProvider';
import { Button } from '@/components/ui/Button';
import { DatePicker } from '@/components/ui/DatePicker';
import { GuestSelector } from '@/components/ui/GuestSelector';
import { cn } from '@/lib/utils';
import type { Locale } from '@/types';
import type { BookingLabels } from '@/types/labels';
import styles from './BookingBar.module.scss';

export interface BookingBarProps {
  locale?: Locale;
  labels: BookingLabels;
  /** Where the date and guest popovers open. Use 'top' when the bar sits low in the viewport. */
  placement?: 'bottom' | 'top';
  maxAdults?: number;
  maxChildren?: number;
  minNights?: number;
  className?: string;
}

/**
 * Dates + guests + "Check availability". Floats over the hero on tablet and
 * desktop; on phones the StickyMobileBookingBar takes over.
 */
export function BookingBar({
  locale = 'en',
  labels,
  placement = 'top',
  maxAdults = 8,
  maxChildren = 6,
  minNights = 1,
  className,
}: BookingBarProps) {
  const { request, setRequest, open } = useBooking();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        open();
      }}
      aria-label={labels.checkAvailability}
      className={cn(styles.bookingBar, className)}
    >
      <DatePicker
        variant="bar"
        value={{ checkIn: request.checkIn, checkOut: request.checkOut }}
        onChange={(range) => setRequest(range)}
        locale={locale}
        labels={labels}
        placement={placement}
        minNights={minNights}
        className={styles.bookingBarDates}
      />
      <span aria-hidden className={styles.bookingBarDivider} />
      <GuestSelector
        variant="bar"
        value={{ adults: request.adults, children: request.children }}
        onChange={(guests) => setRequest(guests)}
        labels={labels}
        placement={placement}
        maxAdults={maxAdults}
        maxChildren={maxChildren}
        className={styles.bookingBarGuests}
      />
      <Button type="submit" size="lg" shape="arch" icon="arrow" className={styles.bookingBarAction}>
        {labels.checkAvailability}
      </Button>
    </form>
  );
}
