'use client';

import dynamic from 'next/dynamic';
import { useCallback, useRef, useState } from 'react';
import { useDismiss } from '@/lib/hooks';
import { cn, formatDate } from '@/lib/utils';
import type { DateRange, Locale } from '@/types';
import { Icon } from '../Icon';
import styles from './DatePicker.module.scss';
import { defaultLabels, type DatePickerLabels } from './labels';

const Calendar = dynamic(() => import('./Calendar').then((file) => file.Calendar), { ssr: false });

export interface DatePickerProps {
  value?: DateRange;
  onChange?: (range: DateRange) => void;
  locale?: Locale;
  labels?: DatePickerLabels;
  /** 'bar' for the floating BookingBar, 'field' for forms, 'inline' for an always-visible calendar. */
  variant?: 'bar' | 'field' | 'inline';
  /** Open the popover above the trigger (useful near the bottom of the hero). */
  placement?: 'bottom' | 'top';
  minNights?: number;
  className?: string;
  /** Lets a parent open the picker programmatically. */
  defaultOpen?: boolean;
}

export function DatePicker({
  value,
  onChange,
  locale = 'en',
  labels = defaultLabels,
  variant = 'field',
  placement = 'bottom',
  minNights = 1,
  className,
  defaultOpen = false,
}: DatePickerProps) {
  const [internal, setInternal] = useState<DateRange>({ checkIn: null, checkOut: null });
  const range = value ?? internal;
  const setRange = useCallback(
    (next: DateRange) => {
      if (!value) setInternal(next);
      onChange?.(next);
    },
    [value, onChange],
  );

  const [open, setOpen] = useState(defaultOpen);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, close, open);

  const display = (date: Date | null) =>
    date ? formatDate(date, locale, { weekday: 'short', day: 'numeric', month: 'short' }) : labels.addDate;

  const calendar = (
    <Calendar
      value={range}
      onChange={setRange}
      locale={locale}
      labels={labels}
      minNights={minNights}
      onComplete={variant === 'inline' ? undefined : close}
    />
  );

  if (variant === 'inline') return <div className={className}>{calendar}</div>;

  const segment = (label: string, date: Date | null) =>
    variant === 'bar' ? (
      <span className={styles.datePickerBarField}>
        <span className={styles.datePickerBarFieldLabel}>{label}</span>
        <span className={cn(styles.datePickerBarFieldValue, !date && styles.datePickerValueIsEmpty)}>
          {display(date)}
        </span>
      </span>
    ) : (
      <span className={styles.datePickerField}>
        <span className={styles.datePickerFieldLabel}>{label}</span>
        <span className={cn(styles.datePickerFieldValue, !date && styles.datePickerValueIsEmpty)}>{display(date)}</span>
      </span>
    );

  return (
    <div ref={ref} className={cn(styles.datePicker, className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={cn(
          styles.datePickerTrigger,
          variant === 'bar' ? styles.datePickerTriggerIsBar : styles.datePickerTriggerIsField,
        )}
      >
        {variant === 'bar' ? <Icon name="calendar" className={styles.datePickerIcon} /> : null}
        {segment(labels.checkIn, range.checkIn)}
        {variant === 'bar' ? <span aria-hidden className={styles.datePickerDivider} /> : null}
        {segment(labels.checkOut, range.checkOut)}
      </button>
      {open ? (
        <div
          role="dialog"
          aria-label={labels.selectDates}
          className={cn(
            styles.datePickerPopover,
            placement === 'top' ? styles.datePickerPopoverIsAbove : styles.datePickerPopoverIsBelow,
          )}
        >
          {calendar}
          <div className={styles.datePickerFooter}>
            <button
              type="button"
              onClick={() => setRange({ checkIn: null, checkOut: null })}
              className={styles.datePickerClearButton}
            >
              {labels.clearDates}
            </button>
            <button type="button" onClick={close} className={styles.datePickerDoneButton}>
              {labels.done}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
