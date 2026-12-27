'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useId, useRef, useState } from 'react';
import { useDismiss } from '@/lib/hooks';
import { cn, format } from '@/lib/utils';
import type { GuestCount } from '@/types';
import { Icon } from '../Icon';

export interface GuestSelectorLabels {
  guests: string;
  adults: string;
  adultsHint: string;
  children: string;
  childrenHint: string;
  guestsOne: string;
  guestsMany: string;
  increase: string;
  decrease: string;
  done: string;
}

const defaultLabels: GuestSelectorLabels = {
  guests: 'Guests',
  adults: 'Adults',
  adultsHint: 'Ages 13 and over',
  children: 'Children',
  childrenHint: 'Ages 2 to 12',
  guestsOne: '1 guest',
  guestsMany: '{count} guests',
  increase: 'Add one',
  decrease: 'Remove one',
  done: 'Done',
};

export interface GuestSelectorProps {
  value?: GuestCount;
  onChange?: (value: GuestCount) => void;
  labels?: GuestSelectorLabels;
  maxAdults?: number;
  maxChildren?: number;
  variant?: 'bar' | 'field';
  placement?: 'bottom' | 'top';
  className?: string;
}

export function guestSummary(value: GuestCount, labels: Pick<GuestSelectorLabels, 'guestsOne' | 'guestsMany'>): string {
  const total = value.adults + value.children;
  return total === 1 ? labels.guestsOne : format(labels.guestsMany, { count: total });
}

export function GuestSelector({
  value,
  onChange,
  labels = defaultLabels,
  maxAdults = 8,
  maxChildren = 6,
  variant = 'field',
  placement = 'bottom',
  className,
}: GuestSelectorProps) {
  const [internal, setInternal] = useState<GuestCount>({ adults: 2, children: 0 });
  const guests = value ?? internal;
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, close, open);
  const reduce = useReducedMotion();
  const id = useId();

  const update = (next: GuestCount) => {
    if (!value) setInternal(next);
    onChange?.(next);
  };

  const rows: { key: keyof GuestCount; label: string; hint: string; min: number; max: number }[] = [
    { key: 'adults', label: labels.adults, hint: labels.adultsHint, min: 1, max: maxAdults },
    { key: 'children', label: labels.children, hint: labels.childrenHint, min: 0, max: maxChildren },
  ];

  return (
    <div ref={ref} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        className={cn(
          'flex w-full items-center gap-3 text-start text-ink',
          variant === 'bar'
            ? 'rounded-lg px-4 py-3 transition-colors hover:bg-ink/5'
            : 'rounded-md border border-field-line bg-surface px-4 py-2.5 transition-colors hover:border-ink/40',
        )}
      >
        {variant === 'bar' ? <Icon name="users" className="hidden text-accent-text sm:block" /> : null}
        <span className="flex flex-1 flex-col items-start">
          <span
            className={cn(
              variant === 'bar' ? 'text-[0.7rem] font-medium uppercase tracking-[0.18em]' : 'text-xs',
              'text-ink-soft',
            )}
          >
            {labels.guests}
          </span>
          <span className={cn('text-base', variant === 'bar' && 'mt-1')}>{guestSummary(guests, labels)}</span>
        </span>
        <Icon name="chevronDown" size={16} className={cn('transition-transform', open && 'rotate-180')} />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            id={`${id}-panel`}
            initial={reduce ? false : { opacity: 0, y: placement === 'top' ? 8 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: placement === 'top' ? 8 : -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'absolute end-0 z-50 w-[min(22rem,calc(100vw-2rem))] rounded-xl border border-line bg-surface p-5 text-ink shadow-2xl',
              placement === 'top' ? 'bottom-full mb-3' : 'top-full mt-3',
            )}
          >
            <ul className="space-y-5">
              {rows.map((row) => (
                <li key={row.key} className="flex items-center justify-between gap-4">
                  <div>
                    <p id={`${id}-${row.key}`} className="font-medium">
                      {row.label}
                    </p>
                    <p className="text-sm text-ink-soft">{row.hint}</p>
                  </div>
                  <div className="flex items-center gap-3" role="group" aria-labelledby={`${id}-${row.key}`}>
                    <button
                      type="button"
                      onClick={() => update({ ...guests, [row.key]: Math.max(row.min, guests[row.key] - 1) })}
                      disabled={guests[row.key] <= row.min}
                      className="grid h-11 w-11 place-items-center rounded-full border border-line transition-colors hover:border-ink disabled:opacity-30"
                      aria-label={`${labels.decrease} — ${row.label}`}
                    >
                      <Icon name="minus" size={16} />
                    </button>
                    <span className="w-6 text-center tabular-nums" aria-live="polite">
                      {guests[row.key]}
                    </span>
                    <button
                      type="button"
                      onClick={() => update({ ...guests, [row.key]: Math.min(row.max, guests[row.key] + 1) })}
                      disabled={guests[row.key] >= row.max}
                      className="grid h-11 w-11 place-items-center rounded-full border border-line transition-colors hover:border-ink disabled:opacity-30"
                      aria-label={`${labels.increase} — ${row.label}`}
                    >
                      <Icon name="plus" size={16} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex justify-end border-t border-line pt-4">
              <button
                type="button"
                onClick={close}
                className="rounded-full bg-ink min-h-11 px-5 py-2 text-sm font-medium text-canvas transition-colors hover:bg-ink/90"
              >
                {labels.done}
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
