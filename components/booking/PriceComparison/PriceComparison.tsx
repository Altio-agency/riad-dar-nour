'use client';

import { useCurrency } from '@/components/providers/CurrencyProvider';
import { Icon } from '@/components/ui/Icon';
import { formatPrice } from '@/lib/currency';
import { cn, format } from '@/lib/utils';
import type { Locale } from '@/types';

export interface PriceComparisonLabels {
  directLabel: string;
  otaLabel: string;
  youSave: string;
  perNight: string;
  includedDirect: string;
}

export interface PriceComparisonProps {
  /** Direct nightly rate in the base currency. */
  directPrice?: number;
  /** Typical platform rate in the base currency. */
  otaPrice?: number;
  /** Short perks listed under the direct price. */
  perks?: string[];
  /** Optional context, e.g. the room name. */
  caption?: string;
  locale?: Locale;
  labels?: PriceComparisonLabels;
  className?: string;
}

const defaultLabels: PriceComparisonLabels = {
  directLabel: 'Our website',
  otaLabel: 'Booking platforms',
  youSave: 'You save {amount} per night',
  perNight: 'per night',
  includedDirect: 'Only when you book direct',
};

/** Side-by-side direct vs. platform price with the saving spelled out. */
export function PriceComparison({
  directPrice = 240,
  otaPrice = 276,
  perks = ['Breakfast on the roof', 'Welcome mint tea', 'Late check-out'],
  caption,
  locale = 'en',
  labels = defaultLabels,
  className,
}: PriceComparisonProps) {
  const { currency } = useCurrency();
  const saving = Math.max(0, otaPrice - directPrice);

  return (
    <div className={cn('overflow-hidden rounded-xl border border-line bg-surface', className)} suppressHydrationWarning>
      {caption ? <p className="border-b border-line px-6 py-3 text-sm text-ink-soft">{caption}</p> : null}
      <div className="grid grid-cols-2">
        <div className="border-e border-line p-6">
          <p className="text-sm text-ink-soft">{labels.otaLabel}</p>
          <p className="mt-2 font-heading text-3xl text-ink-soft line-through decoration-1">
            {formatPrice(otaPrice, currency, locale)}
          </p>
          <p className="mt-1 text-xs text-ink-soft">{labels.perNight}</p>
        </div>
        <div className="relative bg-accent/[0.07] p-6">
          <p className="flex items-center gap-2 text-sm font-medium text-accent-text">
            <Icon name="sparkle" size={16} />
            {labels.directLabel}
          </p>
          <p className="mt-2 font-heading text-4xl font-semibold">{formatPrice(directPrice, currency, locale)}</p>
          <p className="mt-1 text-xs text-ink-soft">{labels.perNight}</p>
        </div>
      </div>
      {saving > 0 ? (
        <p className="bg-ink px-6 py-3 text-center text-sm font-medium text-canvas">
          {format(labels.youSave, { amount: formatPrice(saving, currency, locale) })}
        </p>
      ) : null}
      {perks.length > 0 ? (
        <div className="px-6 py-5">
          <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">{labels.includedDirect}</p>
          <ul className="mt-3 space-y-2">
            {perks.map((perk) => (
              <li key={perk} className="flex items-center gap-3 text-sm">
                <Icon name="check" size={16} className="text-olive" />
                {perk}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
