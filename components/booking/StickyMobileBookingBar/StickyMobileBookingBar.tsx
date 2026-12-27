'use client';

import { useBooking } from '@/components/providers/BookingProvider';
import { Icon } from '@/components/ui/Icon';
import { Price } from '@/components/ui/Price';
import { useScrolled } from '@/lib/hooks';
import { cn, formatDate } from '@/lib/utils';
import type { Locale } from '@/types';
import type { BookingLabels } from '@/types/labels';
import styles from './StickyMobileBookingBar.module.scss';

export interface StickyMobileBookingBarProps {
  /** Lowest nightly rate (base currency) shown as "From …". */
  fromPrice?: number;
  locale?: Locale;
  labels: BookingLabels;
  /** Pixels scrolled before the bar slides in. */
  showAfter?: number;
  className?: string;
}

/** Phone-only booking bar pinned to the bottom of the screen. */
export function StickyMobileBookingBar({
  fromPrice = 125,
  locale = 'en',
  labels,
  showAfter = 240,
  className,
}: StickyMobileBookingBarProps) {
  const { request, open, isOpen } = useBooking();
  const scrolled = useScrolled(showAfter);
  const visible = scrolled && !isOpen;

  const dates =
    request.checkIn && request.checkOut
      ? `${formatDate(request.checkIn, locale)} – ${formatDate(request.checkOut, locale)}`
      : null;

  return (
    <div
      inert={!visible}
      className={cn(styles.stickyMobileBookingBar, !visible && styles.stickyMobileBookingBarIsHidden, className)}
    >
      <div className={styles.stickyMobileBookingBarRow}>
        <div className={styles.stickyMobileBookingBarInfo}>
          {dates ? (
            <p className={styles.stickyMobileBookingBarDates}>{dates}</p>
          ) : (
            <p className={styles.stickyMobileBookingBarText}>
              <span className={styles.stickyMobileBookingBarMuted}>{labels.from} </span>
              <Price amount={fromPrice} locale={locale} className={styles.stickyMobileBookingBarPrice} />
              <span className={styles.stickyMobileBookingBarMuted}> · {labels.perNight}</span>
            </p>
          )}
          <p className={styles.stickyMobileBookingBarNote}>{labels.bestRate}</p>
        </div>
        <button type="button" onClick={() => open()} className={styles.stickyMobileBookingBarButton}>
          <Icon name="calendar" size={18} />
          {labels.stickyCta}
        </button>
      </div>
    </div>
  );
}
