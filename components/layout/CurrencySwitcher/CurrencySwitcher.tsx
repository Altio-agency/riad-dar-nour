'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useId, useRef, useState } from 'react';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { Icon } from '@/components/ui/Icon';
import { radioGroupKeys } from '@/lib/a11y';
import { SUPPORTED_CURRENCIES, currencySymbol } from '@/lib/currency';
import { useDismiss } from '@/lib/hooks';
import { cn } from '@/lib/utils';
import type { CurrencyCode, Locale } from '@/types';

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
        className={cn('flex flex-wrap gap-2', className)}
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
              'rounded-full border min-h-11 px-4 py-2 text-sm transition-colors',
              code === currency ? 'border-current bg-tint font-medium' : 'border-tint opacity-70 hover:opacity-100',
            )}
          >
            {code}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-label={`${label}: ${currency}`}
        className="flex h-11 items-center gap-1 rounded-full px-3 text-sm font-medium tracking-wider transition-colors hover:bg-tint"
        suppressHydrationWarning
      >
        <span suppressHydrationWarning>{currency}</span>
        <Icon name="chevronDown" size={14} className={cn('transition-transform', open && 'rotate-180')} />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.ul
            id={`${id}-list`}
            aria-label={label}
            initial={{ opacity: 0, y: placement === 'top' ? 6 : -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: placement === 'top' ? 6 : -6 }}
            transition={{ duration: 0.25 }}
            className={cn(
              'absolute end-0 z-50 min-w-[9rem] overflow-hidden rounded-lg border border-line bg-surface py-2 text-ink shadow-xl',
              placement === 'top' ? 'bottom-full mb-2' : 'top-full mt-2',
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
                  className={cn(
                    'flex w-full items-center justify-between gap-4 min-h-11 px-4 py-2.5 text-sm transition-colors hover:bg-ink/5',
                    code === currency && 'font-medium text-accent-text',
                  )}
                >
                  <span>{code}</span>
                  <span className="text-ink-soft">{currencySymbol(code, locale)}</span>
                </button>
              </li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
