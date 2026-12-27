'use client';

import { useId, type ReactNode } from 'react';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { Icon } from '@/components/ui/Icon';
import { radioGroupKeys } from '@/lib/a11y';
import { formatPrice } from '@/lib/currency';
import { cn, format } from '@/lib/utils';
import type { BedType, Locale, RoomView } from '@/types';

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
      className={cn(
        'rounded-full border min-h-11 px-4 py-2 text-sm transition-all duration-300',
        active ? 'border-ink bg-ink text-canvas' : 'border-line bg-surface hover:border-ink/50',
      )}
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
    <section
      aria-labelledby={`${id}-title`}
      className={cn('rounded-xl border border-line bg-surface/70 p-5 backdrop-blur sm:p-7', className)}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 id={`${id}-title`} className="flex items-center gap-3 font-heading text-2xl">
          <Icon name="compass" className="text-accent-text" />
          {labels.filterTitle}
        </h2>
        <div className="flex items-center gap-4 text-sm">
          {resultCount !== undefined ? (
            <p aria-live="polite" className="text-ink-soft">
              {resultCount === 1 ? labels.resultsOne : format(labels.resultsMany, { count: resultCount })}
            </p>
          ) : null}
          <button
            type="button"
            onClick={() => onChange({ view: 'any', bed: 'any', guests: 1, maxPrice: priceRange[1] })}
            disabled={isDefault}
            className="font-medium text-accent-text underline-offset-4 hover:underline disabled:opacity-40 disabled:no-underline"
          >
            {labels.reset}
          </button>
        </div>
      </div>

      <div className="grid gap-7 lg:grid-cols-[1.4fr_1.2fr_0.8fr_1fr]">
        <fieldset>
          <legend className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">{labels.view}</legend>
          <div role="radiogroup" onKeyDown={radioGroupKeys} aria-label={labels.view} className="flex flex-wrap gap-2">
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
          <legend className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">{labels.bed}</legend>
          <div role="radiogroup" onKeyDown={radioGroupKeys} aria-label={labels.bed} className="flex flex-wrap gap-2">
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
          <legend className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">
            {labels.capacity}
          </legend>
          <div className="inline-flex items-center gap-3 rounded-full border border-line bg-surface p-1">
            <button
              type="button"
              onClick={() => set({ guests: Math.max(1, value.guests - 1) })}
              disabled={value.guests <= 1}
              className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-ink/5 disabled:opacity-30"
              aria-label={`− ${labels.capacity}`}
            >
              <Icon name="minus" size={16} />
            </button>
            <span className="w-8 text-center tabular-nums" aria-live="polite">
              {value.guests}+
            </span>
            <button
              type="button"
              onClick={() => set({ guests: Math.min(maxGuests, value.guests + 1) })}
              disabled={value.guests >= maxGuests}
              className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-ink/5 disabled:opacity-30"
              aria-label={`+ ${labels.capacity}`}
            >
              <Icon name="plus" size={16} />
            </button>
          </div>
        </fieldset>

        <div>
          <label
            htmlFor={`${id}-price`}
            className="mb-3 block text-xs font-medium uppercase tracking-[0.2em] text-ink-soft"
          >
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
            className="w-full accent-[rgb(var(--color-accent))]"
            aria-valuetext={formatPrice(value.maxPrice, currency, locale)}
          />
        </div>
      </div>
    </section>
  );
}
