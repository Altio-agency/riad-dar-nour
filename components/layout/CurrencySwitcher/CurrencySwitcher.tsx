'use client';

import { useCallback, useId, useRef, useState } from 'react';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { Icon } from '@/components/ui/Icon';
import { radioGroupKeys } from '@/lib/a11y';
import { SUPPORTED_CURRENCIES, currencySymbol } from '@/lib/currency';
import { useDismiss } from '@/lib/hooks';
import { cn } from '@/lib/utils';
import type { CurrencyCode, Locale } from '@/types';
import styles from './CurrencySwitcher.module.scss';

export interface CurrencySwitcherProps {
  locale?: Locale;
  label?: string;
  currencies?: CurrencyCode[];
  variant?: 'dropdown' | 'list';
  placement?: 'bottom' | 'top';
  className?: string;
}

export function CurrencySwitcher({
  locale = 'en',
  label = 'Currency',
  currencies = SUPPORTED_CURRENCIES,
  variant = 'dropdown',
  placement = 'bottom',
  className,
}: CurrencySwitcherProps) {
  const { currency, setCurrency } = useCurrency();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, close, open);
  const id = useId();

  if (variant === 'list') {
    return (
      <div
        role="radiogroup"
        onKeyDown={radioGroupKeys}
        aria-label={label}
        className={cn(styles.currencySwitcherOptions, className)}
      >
        {currencies.map((code) => (
          <button
            key={code}
            type="button"
            role="radio"
            aria-checked={code === currency}
            tabIndex={code === currency ? 0 : -1}
            onClick={() => setCurrency(code)}
            className={cn(
              styles.currencySwitcherOption,
              code === currency ? styles.currencySwitcherOptionIsActive : styles.currencySwitcherOptionIsIdle,
            )}
          >
            {code}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className={cn(styles.currencySwitcher, className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-label={`${label}: ${currency}`}
        className={styles.currencySwitcherTrigger}
        suppressHydrationWarning
      >
        <span suppressHydrationWarning>{currency}</span>
        <Icon
          name="chevronDown"
          size={14}
          className={cn(styles.currencySwitcherIcon, open && styles.currencySwitcherIconIsOpen)}
        />
      </button>
      {open ? (
        <ul
          id={`${id}-list`}
          aria-label={label}
          className={cn(
            styles.currencySwitcherList,
            placement === 'top' ? styles.currencySwitcherListIsAbove : styles.currencySwitcherListIsBelow,
          )}
        >
          {currencies.map((code) => (
            <li key={code}>
              <button
                type="button"
                aria-pressed={code === currency}
                onClick={() => {
                  setCurrency(code);
                  close();
                }}
                className={cn(styles.currencySwitcherItem, code === currency && styles.currencySwitcherItemIsActive)}
              >
                <span>{code}</span>
                <span className={styles.currencySwitcherSymbol}>{currencySymbol(code, locale)}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
