'use client';

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useIsRtl, useMediaQuery } from '@/lib/hooks';
import { addDays, cn, format, formatDate, intlLocale, isSameDay, nightsBetween, startOfDay } from '@/lib/utils';
import type { DateRange, Locale } from '@/types';
import { Icon } from '../Icon';
import styles from './Calendar.module.scss';
import { defaultLabels, type DatePickerLabels } from './labels';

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
    <div className={styles.calendar}>
      <div className={styles.calendarTop}>
        <button
          type="button"
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
          disabled={!canGoBack}
          className={styles.calendarArrow}
          aria-label={labels.prevMonth}
        >
          <Icon name="chevronLeft" />
        </button>
        <p className={styles.calendarStatus} aria-live="polite">
          {status}
        </p>
        <button
          type="button"
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
          className={styles.calendarArrowNext}
          aria-label={labels.nextMonth}
        >
          <Icon name="chevronRight" />
        </button>
      </div>

      <div className={styles.calendarMonths} onKeyDown={onKeyDown} onMouseLeave={() => setHover(null)}>
        {visibleMonths.map((month) => (
          <div key={month.toISOString()} className={cn(shown === 1 && styles.calendarMonthIsSingle)}>
            <p className={styles.calendarMonthTitle}>{formatDate(month, locale, { month: 'long', year: 'numeric' })}</p>
            <div className={styles.calendarWeekdays} aria-hidden>
              {weekdays.map((w, i) => (
                <span key={i} className={styles.calendarWeekday}>
                  {w}
                </span>
              ))}
            </div>
            <div
              className={styles.calendarDays}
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
                      styles.calendarDayCell,
                      between && styles.calendarDayCellIsBetween,
                      isStart && value.checkOut && styles.calendarDayCellIsStart,
                      isEnd && styles.calendarDayCellIsEnd,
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
                        styles.calendarDay,
                        styles.calendarDayDisabled,
                        !selected && !disabled && styles.calendarDayIsFree,
                        selected && styles.calendarDayIsSelected,
                        isSameDay(day, today) && !selected && styles.calendarDayIsToday,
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
