import { RoomCard } from '@/components/rooms/RoomCard';
import { Reveal } from '@/components/ui/Reveal';
import { roomCardLabels, type RoomCardLabels } from '@/lib/labels';
import { cn } from '@/lib/utils';
import type { Locale, RoomData } from '@/types';

export interface RoomGridProps {
  rooms?: RoomData[];
  locale?: Locale;
  labels?: RoomCardLabels;
  columns?: 2 | 3;
  /** Offsets every other card vertically for an editorial rhythm. */
  staggered?: boolean;
  className?: string;
}

const arches = ['round', 'pointed', 'horseshoe'] as const;

export function RoomGrid({
  rooms = [],
  locale = 'en',
  labels = roomCardLabels(),
  columns = 3,
  staggered = true,
  className,
}: RoomGridProps) {
  return (
    <ul
      className={cn(
        'grid gap-x-8 gap-y-16 sm:grid-cols-2',
        columns === 3 && 'lg:grid-cols-3',
        className,
      )}
    >
      {rooms.map((room, i) => (
        <Reveal
          key={room.slug}
          as="li"
          delay={(i % columns) * 0.12}
          className={cn(staggered && columns === 3 && i % 3 === 1 && 'lg:mt-20', staggered && columns === 2 && i % 2 === 1 && 'sm:mt-24')}
        >
          <RoomCard room={room} locale={locale} labels={labels} arch={arches[i % arches.length]} priority={i < 2} />
        </Reveal>
      ))}
    </ul>
  );
}
