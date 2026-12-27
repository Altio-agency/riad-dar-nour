'use client';

import { useId, type ReactNode } from 'react';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { Icon } from '@/components/ui/Icon';
import { radioGroupKeys } from '@/lib/a11y';
import { formatPrice } from '@/lib/currency';
import { cn, format } from '@/lib/utils';
import type { BedType, Locale, RoomView } from '@/types';
import styles from './RoomFilters.module.scss';

export interface RoomFilterState {
  view: RoomView | 'any';
  bed: BedType | 'any';
  /** Minimum capacity required. */
  guests: number;
  /** Maximum nightly price in the base currency. */
  maxPrice: number;
}

export interface RoomFiltersLabels {
  filterTitle: string;
  view: string;
  bed: string;
  capacity: string;
  maxPrice: string;
  any: string;
  reset: string;
  resultsOne: string;
  resultsMany: string;
  views: Record<RoomView, string>;
  beds: Record<BedType, string>;
}

export interface RoomFiltersProps {
  value: RoomFilterState;
  onChange: (value: RoomFilterState) => void;
  views?: RoomView[];
  beds?: BedType[];
  maxGuests?: number;
  priceRange?: [number, number];
  resultCount?: number;
  locale?: Locale;
  labels?: RoomFiltersLabels;
  className?: string;
}

const defaultLabels: RoomFiltersLabels = {
  filterTitle: 'Find your room',
  view: 'View',
  bed: 'Bed',
  capacity: 'Guests',
  maxPrice: 'Up to {amount} per night',
  any: 'Any',
  reset: 'Reset',
  resultsOne: '1 room',
  resultsMany: '{count} rooms',
  views: { courtyard: 'Courtyard', garden: 'Orange-tree patio', rooftop: 'Rooftop', medina: 'Medina' },
  beds: { king: 'King bed', queen: 'Queen bed', twin: 'Twin beds', family: 'King + twin' },
};

function Chip({ active, children, onClick }: { active: boolean; children: ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      tabIndex={active ? 0 : -1}
      onClick={onClick}
      className={cn(styles.roomFiltersChip, active ? styles.roomFiltersChipIsActive : styles.roomFiltersChipIsIdle)}
    >
      {children}
    </button>
  );
}

/** Filter rooms by view, bed type, capacity and price. Controlled component. */
export function RoomFilters({
  value,
  onChange,
  views = ['courtyard', 'garden', 'rooftop', 'medina'],
  beds = ['king', 'queen', 'twin', 'family'],
  maxGuests = 4,
  priceRange = [100, 350],
  resultCount,
  locale = 'en',
  labels = defaultLabels,
  className,
}: RoomFiltersProps) {
  const { currency } = useCurrency();
  const id = useId();
  const set = (patch: Partial<RoomFilterState>) => onChange({ ...value, ...patch });
  const isDefault = value.view === 'any' && value.bed === 'any' && value.guests <= 1 && value.maxPrice >= priceRange[1];

  return (
    <section aria-labelledby={`${id}-title`} className={cn(styles.roomFilters, className)}>
      <div className={styles.roomFiltersTop}>
        <h2 id={`${id}-title`} className={styles.roomFiltersTitle}>
          <Icon name="compass" className={styles.roomFiltersTitleIcon} />
          {labels.filterTitle}
        </h2>
        <div className={styles.roomFiltersSummary}>
          {resultCount !== undefined ? (
            <p aria-live="polite" className={styles.roomFiltersCount}>
              {resultCount === 1 ? labels.resultsOne : format(labels.resultsMany, { count: resultCount })}
            </p>
          ) : null}
          <button
            type="button"
            onClick={() => onChange({ view: 'any', bed: 'any', guests: 1, maxPrice: priceRange[1] })}
            disabled={isDefault}
            className={styles.roomFiltersResetButton}
          >
            {labels.reset}
          </button>
        </div>
      </div>

      <div className={styles.roomFiltersGrid}>
        <fieldset>
          <legend className={styles.roomFiltersLegend}>{labels.view}</legend>
          <div
            role="radiogroup"
            onKeyDown={radioGroupKeys}
            aria-label={labels.view}
            className={styles.roomFiltersChips}
          >
            <Chip active={value.view === 'any'} onClick={() => set({ view: 'any' })}>
              {labels.any}
            </Chip>
            {views.map((v) => (
              <Chip key={v} active={value.view === v} onClick={() => set({ view: v })}>
                {labels.views[v]}
              </Chip>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={styles.roomFiltersLegend}>{labels.bed}</legend>
          <div role="radiogroup" onKeyDown={radioGroupKeys} aria-label={labels.bed} className={styles.roomFiltersChips}>
            <Chip active={value.bed === 'any'} onClick={() => set({ bed: 'any' })}>
              {labels.any}
            </Chip>
            {beds.map((b) => (
              <Chip key={b} active={value.bed === b} onClick={() => set({ bed: b })}>
                {labels.beds[b]}
              </Chip>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={styles.roomFiltersLegend}>{labels.capacity}</legend>
          <div className={styles.roomFiltersStepper}>
            <button
              type="button"
              onClick={() => set({ guests: Math.max(1, value.guests - 1) })}
              disabled={value.guests <= 1}
              className={styles.roomFiltersStepperButton}
              aria-label={`− ${labels.capacity}`}
            >
              <Icon name="minus" size={16} />
            </button>
            <span className={styles.roomFiltersStepperValue} aria-live="polite">
              {value.guests}+
            </span>
            <button
              type="button"
              onClick={() => set({ guests: Math.min(maxGuests, value.guests + 1) })}
              disabled={value.guests >= maxGuests}
              className={styles.roomFiltersStepperButton}
              aria-label={`+ ${labels.capacity}`}
            >
              <Icon name="plus" size={16} />
            </button>
          </div>
        </fieldset>

        <div>
          <label htmlFor={`${id}-price`} className={styles.roomFiltersPriceLabel}>
            {format(labels.maxPrice, { amount: formatPrice(value.maxPrice, currency, locale) })}
          </label>
          <input
            id={`${id}-price`}
            type="range"
            min={priceRange[0]}
            max={priceRange[1]}
            step={5}
            value={value.maxPrice}
            onChange={(e) => set({ maxPrice: Number(e.target.value) })}
            className={styles.roomFiltersPriceInput}
            aria-valuetext={formatPrice(value.maxPrice, currency, locale)}
          />
        </div>
      </div>
    </section>
  );
}
