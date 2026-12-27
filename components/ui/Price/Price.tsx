'use client';

import { useCurrency } from '@/components/providers/CurrencyProvider';
import { formatPrice } from '@/lib/currency';
import { cn } from '@/lib/utils';
import type { Locale } from '@/types';
import styles from './Price.module.scss';

export interface PriceProps {
  /** Amount in the base currency from site.config.ts. */
  amount?: number;
  locale?: Locale;
  className?: string;
  /** Render struck-through (e.g. the OTA price). */
  strike?: boolean;
}

/** A price in the guest's chosen display currency. */
export function Price({ amount = 0, locale = 'en', className, strike = false }: PriceProps) {
  const { currency } = useCurrency();
  const Tag = strike ? 's' : 'span';
  return (
    <Tag className={cn(styles.price, className)} suppressHydrationWarning>
      {formatPrice(amount, currency, locale)}
    </Tag>
  );
}
