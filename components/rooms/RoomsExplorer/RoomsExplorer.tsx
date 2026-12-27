'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { RoomCard } from '@/components/rooms/RoomCard';
import { RoomFilters, type RoomFilterState, type RoomFiltersLabels } from '@/components/rooms/RoomFilters';
import type { RoomCardLabels } from '@/lib/labels';
import { roomCardLabels } from '@/lib/labels';
import { cn } from '@/lib/utils';
import type { BedType, Locale, RoomData, RoomView } from '@/types';

export interface RoomsExplorerProps {
  rooms?: RoomData[];
  locale?: Locale;
  cardLabels?: RoomCardLabels;
  filterLabels?: RoomFiltersLabels;
  noResultsLabel?: string;
  className?: string;
}

const arches = ['round', 'pointed', 'horseshoe'] as const;

/** RoomFilters + an animated grid of matching RoomCards. */
export function RoomsExplorer({
  rooms = [],
  locale = 'en',
  cardLabels = roomCardLabels(),
  filterLabels,
  noResultsLabel = 'No room matches these filters.',
  className,
}: RoomsExplorerProps) {
  const prices = rooms.map((r) => r.price);
  const priceRange: [number, number] = [
    Math.floor(Math.min(...prices, 100) / 10) * 10,
    Math.ceil(Math.max(...prices, 200) / 10) * 10,
  ];
  const views = Array.from(new Set(rooms.map((r) => r.view))) as RoomView[];
  const beds = Array.from(new Set(rooms.map((r) => r.bed))) as BedType[];
  const maxGuests = Math.max(...rooms.map((r) => r.capacity), 2);

  const [filters, setFilters] = useState<RoomFilterState>({
    view: 'any',
    bed: 'any',
    guests: 1,
    maxPrice: priceRange[1],
  });

  const results = useMemo(
    () =>
      rooms.filter(
        (r) =>
          (filters.view === 'any' || r.view === filters.view) &&
          (filters.bed === 'any' || r.bed === filters.bed) &&
          r.capacity >= filters.guests &&
          r.price <= filters.maxPrice,
      ),
    [rooms, filters],
  );

  return (
    <div className={className}>
      <RoomFilters
        value={filters}
        onChange={setFilters}
        views={views}
        beds={beds}
        maxGuests={maxGuests}
        priceRange={priceRange}
        resultCount={results.length}
        locale={locale}
        labels={filterLabels}
      />

      <motion.ul layout className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {results.map((room, i) => (
            <motion.li
              key={room.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={cn(i % 3 === 1 && 'lg:mt-20')}
            >
              <RoomCard
                room={room}
                locale={locale}
                labels={cardLabels}
                arch={arches[i % arches.length]}
                priority={i < 3}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {results.length === 0 ? (
        <p className="mx-auto mt-6 max-w-md text-center text-lg text-ink-soft" role="status">
          {noResultsLabel}
        </p>
      ) : null}
    </div>
  );
}
