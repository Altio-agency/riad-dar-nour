'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useBooking } from '@/components/providers/BookingProvider';
import { Icon } from '@/components/ui/Icon';
import { Price } from '@/components/ui/Price';
import { useScrolled } from '@/lib/hooks';
import { defaultLabels } from '@/lib/labels';
import { cn, formatDate } from '@/lib/utils';
import type { Locale } from '@/types';
import type { BookingLabels } from '@/types/labels';

export interface StickyMobileBookingBarProps {
  /** Lowest nightly rate (base currency) shown as "From …". */
  fromPrice?: number;
  locale?: Locale;
  labels?: BookingLabels;
  /** Pixels scrolled before the bar slides in. */
  showAfter?: number;
  className?: string;
}

/** Phone-only booking bar pinned to the bottom of the screen. */
export function StickyMobileBookingBar({
  fromPrice = 125,
  locale = 'en',
  labels = defaultLabels.booking,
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
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          exit={{ y: '110%' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            'fixed inset-x-0 bottom-0 z-40 border-t border-line bg-canvas/95 px-4 pt-3 pb-safe shadow-[0_-12px_30px_-18px_rgb(var(--color-overlay)/0.5)] backdrop-blur-md md:hidden',
            className,
          )}
        >
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              {dates ? (
                <p className="truncate text-sm font-medium">{dates}</p>
              ) : (
                <p className="text-sm">
                  <span className="text-ink-soft">{labels.from} </span>
                  <Price amount={fromPrice} locale={locale} className="font-heading text-xl font-semibold" />
                  <span className="text-ink-soft"> · {labels.perNight}</span>
                </p>
              )}
              <p className="truncate text-xs text-ink-soft">{labels.bestRate}</p>
            </div>
            <button
              type="button"
              onClick={() => open()}
              className="flex h-12 shrink-0 items-center gap-2 rounded-t-[999px] rounded-b-md bg-accent px-5 pt-0.5 text-sm font-medium text-on-accent"
            >
              <Icon name="calendar" size={18} />
              {labels.stickyCta}
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
