'use client';

import { useCallback, useId, useRef, useState } from 'react';
import { useDismiss } from '@/lib/hooks';
import { cn, format } from '@/lib/utils';
import type { GuestCount } from '@/types';
import { Icon } from '../Icon';
import styles from './GuestSelector.module.scss';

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
    <div ref={ref} className={cn(styles.guestSelector, className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        className={cn(
          styles.guestSelectorTrigger,
          variant === 'bar' ? styles.guestSelectorTriggerIsBar : styles.guestSelectorTriggerIsField,
        )}
      >
        {variant === 'bar' ? <Icon name="users" className={styles.guestSelectorIcon} /> : null}
        <span className={styles.guestSelectorText}>
          <span
            className={cn(
              variant === 'bar' ? styles.guestSelectorLabelIsBar : styles.guestSelectorLabelIsField,
              styles.guestSelectorLabel,
            )}
          >
            {labels.guests}
          </span>
          <span className={cn(styles.guestSelectorSummary, variant === 'bar' && styles.guestSelectorSummaryIsBar)}>
            {guestSummary(guests, labels)}
          </span>
        </span>
        <Icon
          name="chevronDown"
          size={16}
          className={cn(styles.guestSelectorChevron, open && styles.guestSelectorChevronIsOpen)}
        />
      </button>
      {open ? (
        <div
          id={`${id}-panel`}
          className={cn(
            styles.guestSelectorPopover,
            placement === 'top' ? styles.guestSelectorPopoverIsAbove : styles.guestSelectorPopoverIsBelow,
          )}
        >
          <ul className={styles.guestSelectorList}>
            {rows.map((row) => (
              <li key={row.key} className={styles.guestSelectorRow}>
                <div>
                  <p id={`${id}-${row.key}`} className={styles.guestSelectorRowTitle}>
                    {row.label}
                  </p>
                  <p className={styles.guestSelectorHint}>{row.hint}</p>
                </div>
                <div className={styles.guestSelectorStepper} role="group" aria-labelledby={`${id}-${row.key}`}>
                  <button
                    type="button"
                    onClick={() => update({ ...guests, [row.key]: Math.max(row.min, guests[row.key] - 1) })}
                    disabled={guests[row.key] <= row.min}
                    className={styles.guestSelectorStepperButton}
                    aria-label={`${labels.decrease} — ${row.label}`}
                  >
                    <Icon name="minus" size={16} />
                  </button>
                  <span className={styles.guestSelectorStepperValue} aria-live="polite">
                    {guests[row.key]}
                  </span>
                  <button
                    type="button"
                    onClick={() => update({ ...guests, [row.key]: Math.min(row.max, guests[row.key] + 1) })}
                    disabled={guests[row.key] >= row.max}
                    className={styles.guestSelectorStepperButton}
                    aria-label={`${labels.increase} — ${row.label}`}
                  >
                    <Icon name="plus" size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className={styles.guestSelectorFooter}>
            <button type="button" onClick={close} className={styles.guestSelectorDoneButton}>
              {labels.done}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
