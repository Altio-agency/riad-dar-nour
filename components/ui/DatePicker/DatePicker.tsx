'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useDismiss, useIsRtl, useMediaQuery } from '@/lib/hooks';
import { addDays, cn, format, formatDate, intlLocale, isSameDay, nightsBetween, startOfDay } from '@/lib/utils';
import type { DateRange, Locale } from '@/types';
import { Icon } from '../Icon';

export interface DatePickerLabels {
  checkIn: string;
  checkOut: string;
  addDate: string;
  selectDates: string;
  selectCheckOut: string;
  prevMonth: string;
  nextMonth: string;
  clearDates: string;
  done: string;
  nightsOne: string;
  nightsMany: string;
}

const defaultLabels: DatePickerLabels = {
  checkIn: 'Check-in',
  checkOut: 'Check-out',
  addDate: 'Add date',
  selectDates: 'Select your dates',
  selectCheckOut: 'Now choose your check-out date',
  prevMonth: 'Previous month',
  nextMonth: 'Next month',
  clearDates: 'Clear dates',
  done: 'Done',
  nightsOne: '1 night',
  nightsMany: '{count} nights',
};

/* ------------------------------------------------------------------ */
/* Calendar                                                            */
/* ------------------------------------------------------------------ */

export interface CalendarProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
  locale?: Locale;
  labels?: DatePickerLabels;
  /** Months shown side by side on wide screens (the second hides on mobile). */
  months?: 1 | 2;
  minNights?: number;
  /** Called once both dates are chosen. */
  onComplete?: () => void;
}

function monthMatrix(year: number, month: number): (Date | null)[] {
  const first = new Date(year, month, 1);
  const lead = (first.getDay() + 6) % 7; // Monday-first weeks
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (Date | null)[] = Array.from({ length: lead }, () => null);
  for (let d = 1; d <= days; d++) cells.push(new Date(year, month, d));
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function Calendar({
  value,
  onChange,
  locale = 'en',
  labels = defaultLabels,
  months = 2,
  minNights = 1,
  onComplete,
}: CalendarProps) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [view, setView] = useState(() => {
    const base = value.checkIn ?? today;
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });
  const [hover, setHover] = useState<Date | null>(null);
  const [focused, setFocused] = useState<Date>(value.checkIn ?? today);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const shouldFocus = useRef(false);
  const rtl = useIsRtl();

  const weekdays = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(intlLocale(locale), { weekday: locale === 'ar' ? 'short' : 'narrow' });
    return Array.from({ length: 7 }, (_, i) => fmt.format(new Date(2024, 0, 1 + i))); // 1 Jan 2024 is a Monday
  }, [locale]);

  // Phones show one month, so keyboard focus never lands on a hidden day.
  const shown = useMediaQuery('(min-width: 768px)') ? months : 1;
  const visibleMonths = Array.from({ length: shown }, (_, i) => new Date(view.getFullYear(), view.getMonth() + i, 1));

  const select = (day: Date) => {
    const { checkIn, checkOut } = value;
    if (!checkIn || checkOut || day <= checkIn) {
      onChange({ checkIn: day, checkOut: null });
      return;
    }
    const nights = nightsBetween(checkIn, day);
    const end = nights < minNights ? addDays(checkIn, minNights) : day;
    onChange({ checkIn, checkOut: end });
    onComplete?.();
  };

  // One day must always be reachable with Tab, also after changing the month.
  const lastDay = new Date(view.getFullYear(), view.getMonth() + shown, 0);
  const tabDay = focused >= view && focused <= lastDay && focused >= today ? focused : view < today ? today : view;

  const moveFocus = (days: number) => {
    let next = addDays(tabDay, days);
    if (next < today) next = today;
    setFocused(next);
    shouldFocus.current = true;
    const firstVisible = view;
    const lastVisible = new Date(view.getFullYear(), view.getMonth() + shown, 0);
    if (next < firstVisible) setView(new Date(next.getFullYear(), next.getMonth(), 1));
    if (next > lastVisible) setView(new Date(next.getFullYear(), next.getMonth() - shown + 1, 1));
  };

  useEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    buttons.current.get(focused.toDateString())?.focus();
  }, [focused, view]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const horizontal = rtl ? -1 : 1;
    const moves: Record<string, number> = {
      ArrowRight: horizontal,
      ArrowLeft: -horizontal,
      ArrowDown: 7,
      ArrowUp: -7,
    };
    if (event.key in moves) {
      event.preventDefault();
      moveFocus(moves[event.key]);
    }
  };

  const inRange = (day: Date) => {
    const { checkIn, checkOut } = value;
    const end = checkOut ?? (checkIn && hover && hover > checkIn ? hover : null);
    return !!checkIn && !!end && day > checkIn && day < end;
  };

  const canGoBack = view > new Date(today.getFullYear(), today.getMonth(), 1);
  const nights = nightsBetween(value.checkIn, value.checkOut);
  const status = !value.checkIn
    ? labels.selectDates
    : !value.checkOut
      ? labels.selectCheckOut
      : nights === 1
        ? labels.nightsOne
        : format(labels.nightsMany, { count: nights });

  return (
    <div className="select-none">
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
          disabled={!canGoBack}
          className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-ink/5 disabled:opacity-30"
          aria-label={labels.prevMonth}
        >
          <Icon name="chevronLeft" />
        </button>
        <p className="text-sm text-ink-soft" aria-live="polite">
          {status}
        </p>
        <button
          type="button"
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
          className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-ink/5"
          aria-label={labels.nextMonth}
        >
          <Icon name="chevronRight" />
        </button>
      </div>

      <div className="grid gap-8 md:grid-cols-2" onKeyDown={onKeyDown} onMouseLeave={() => setHover(null)}>
        {visibleMonths.map((month) => (
          <div key={month.toISOString()} className={cn(shown === 1 && 'md:col-span-2')}>
            <p className="mb-3 text-center font-heading text-xl capitalize">
              {formatDate(month, locale, { month: 'long', year: 'numeric' })}
            </p>
            <div className="grid grid-cols-7 text-center text-xs uppercase tracking-wider text-ink-soft" aria-hidden>
              {weekdays.map((w, i) => (
                <span key={i} className="py-2">
                  {w}
                </span>
              ))}
            </div>
            <div
              className="grid grid-cols-7 gap-y-1"
              role="group"
              aria-label={formatDate(month, locale, { month: 'long', year: 'numeric' })}
            >
              {monthMatrix(month.getFullYear(), month.getMonth()).map((day, i) => {
                if (!day) return <span key={`empty-${i}`} />;
                const disabled = day < today;
                const isStart = isSameDay(day, value.checkIn);
                const isEnd = isSameDay(day, value.checkOut);
                const selected = isStart || isEnd;
                const between = inRange(day);
                return (
                  <div
                    key={day.toISOString()}
                    className={cn(
                      'relative flex justify-center',
                      between && 'bg-accent/10',
                      isStart &&
                        value.checkOut &&
                        'bg-gradient-to-r from-transparent from-50% to-accent/10 to-50% rtl:bg-gradient-to-l',
                      isEnd && 'bg-gradient-to-l from-transparent from-50% to-accent/10 to-50% rtl:bg-gradient-to-r',
                    )}
                  >
                    <button
                      ref={(el) => {
                        if (el) buttons.current.set(day.toDateString(), el);
                        else buttons.current.delete(day.toDateString());
                      }}
                      type="button"
                      disabled={disabled}
                      tabIndex={isSameDay(day, tabDay) ? 0 : -1}
                      onClick={() => select(day)}
                      onMouseEnter={() => setHover(day)}
                      onFocus={() => setFocused(day)}
                      aria-pressed={selected}
                      aria-label={formatDate(day, locale, {
                        weekday: 'long',
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                      className={cn(
                        'relative grid h-11 w-full max-w-11 place-items-center rounded-full text-sm tabular-nums transition-colors duration-200',
                        'disabled:cursor-not-allowed disabled:text-ink-soft/40 disabled:line-through',
                        !selected && !disabled && 'hover:bg-ink/10',
                        selected && 'bg-accent font-medium text-on-accent',
                        isSameDay(day, today) && !selected && 'ring-1 ring-inset ring-ink/30',
                      )}
                    >
                      {day.getDate()}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* DatePicker (trigger + popover)                                      */
/* ------------------------------------------------------------------ */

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
  const reduce = useReducedMotion();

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
      <span className="flex flex-col items-start text-start">
        <span className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink-soft">{label}</span>
        <span className={cn('mt-1 text-base', !date && 'text-ink-soft')}>{display(date)}</span>
      </span>
    ) : (
      <span className="flex flex-1 flex-col items-start rounded-md border border-field-line bg-surface px-4 py-2.5 text-start transition-colors group-hover:border-ink/40">
        <span className="text-xs text-ink-soft">{label}</span>
        <span className={cn('text-base', !date && 'text-ink-soft')}>{display(date)}</span>
      </span>
    );

  return (
    <div ref={ref} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={cn(
          'group flex w-full items-center text-ink',
          variant === 'bar' ? 'gap-6 rounded-lg px-4 py-3 transition-colors hover:bg-ink/5' : 'gap-3',
        )}
      >
        {variant === 'bar' ? <Icon name="calendar" className="hidden text-accent-text sm:block" /> : null}
        {segment(labels.checkIn, range.checkIn)}
        {variant === 'bar' ? <span aria-hidden className="h-8 w-px bg-line" /> : null}
        {segment(labels.checkOut, range.checkOut)}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="dialog"
            aria-label={labels.selectDates}
            initial={reduce ? false : { opacity: 0, y: placement === 'top' ? 8 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: placement === 'top' ? 8 : -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'absolute start-0 z-50 w-[min(42rem,calc(100vw-2rem))] rounded-xl border border-line bg-surface p-5 text-ink shadow-2xl md:p-6',
              placement === 'top' ? 'bottom-full mb-3' : 'top-full mt-3',
            )}
          >
            {calendar}
            <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
              <button
                type="button"
                onClick={() => setRange({ checkIn: null, checkOut: null })}
                className="min-h-11 text-sm text-ink-soft underline-offset-4 hover:text-ink hover:underline"
              >
                {labels.clearDates}
              </button>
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
