'use client';

import { useCurrency } from '@/components/providers/CurrencyProvider';
import { Icon } from '@/components/ui/Icon';
import { formatPrice } from '@/lib/currency';
import { cn, format } from '@/lib/utils';
import type { Locale } from '@/types';
import styles from './PriceComparison.module.scss';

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
    <div className={cn(styles.priceComparison, className)} suppressHydrationWarning>
      {caption ? <p className={styles.priceComparisonCaption}>{caption}</p> : null}
      <div className={styles.priceComparisonColumns}>
        <div className={styles.priceComparisonOta}>
          <p className={styles.priceComparisonOtaLabel}>{labels.otaLabel}</p>
          <p className={styles.priceComparisonOtaPrice}>{formatPrice(otaPrice, currency, locale)}</p>
          <p className={styles.priceComparisonPerNight}>{labels.perNight}</p>
        </div>
        <div className={styles.priceComparisonDirect}>
          <p className={styles.priceComparisonDirectLabel}>
            <Icon name="sparkle" size={16} />
            {labels.directLabel}
          </p>
          <p className={styles.priceComparisonDirectPrice}>{formatPrice(directPrice, currency, locale)}</p>
          <p className={styles.priceComparisonPerNight}>{labels.perNight}</p>
        </div>
      </div>
      {saving > 0 ? (
        <p className={styles.priceComparisonSaving}>
          {format(labels.youSave, { amount: formatPrice(saving, currency, locale) })}
        </p>
      ) : null}
      {perks.length > 0 ? (
        <div className={styles.priceComparisonPerks}>
          <p className={styles.priceComparisonPerksTitle}>{labels.includedDirect}</p>
          <ul className={styles.priceComparisonPerksList}>
            {perks.map((perk) => (
              <li key={perk} className={styles.priceComparisonPerksItem}>
                <Icon name="check" size={16} className={styles.priceComparisonPerksIcon} />
                {perk}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
