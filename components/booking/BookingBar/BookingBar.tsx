'use client';

import { useBooking } from '@/components/providers/BookingProvider';
import { Button } from '@/components/ui/Button';
import { DatePicker } from '@/components/ui/DatePicker';
import { GuestSelector } from '@/components/ui/GuestSelector';
import { defaultLabels } from '@/lib/labels';
import { cn } from '@/lib/utils';
import type { Locale } from '@/types';
import type { BookingLabels } from '@/types/labels';

export interface BookingBarProps {
  locale?: Locale;
  labels?: BookingLabels;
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
  labels = defaultLabels.booking,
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
      className={cn(
        'flex flex-col gap-2 rounded-xl border border-line/60 bg-surface/95 p-2 text-ink shadow-[0_30px_60px_-25px_rgb(var(--color-overlay)/0.55)] backdrop-blur-md md:flex-row md:items-center',
        className,
      )}
    >
      <DatePicker
        variant="bar"
        value={{ checkIn: request.checkIn, checkOut: request.checkOut }}
        onChange={(range) => setRequest(range)}
        locale={locale}
        labels={labels}
        placement={placement}
        minNights={minNights}
        className="md:flex-[2]"
      />
      <span aria-hidden className="hidden h-10 w-px bg-line md:block" />
      <GuestSelector
        variant="bar"
        value={{ adults: request.adults, children: request.children }}
        onChange={(guests) => setRequest(guests)}
        labels={labels}
        placement={placement}
        maxAdults={maxAdults}
        maxChildren={maxChildren}
        className="md:flex-1"
      />
      <Button type="submit" size="lg" shape="arch" icon="arrow" className="md:ms-2">
        {labels.checkAvailability}
      </Button>
    </form>
  );
}
