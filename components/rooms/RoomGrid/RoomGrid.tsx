import { RoomCard } from '@/components/rooms/RoomCard';
import { Reveal } from '@/components/ui/Reveal';
import { roomCardLabels, type RoomCardLabels } from '@/lib/labels';
import { cn } from '@/lib/utils';
import type { Locale, RoomData } from '@/types';
import styles from './RoomGrid.module.scss';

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
    <ul className={cn(styles.roomGridList, columns === 3 && styles.roomGridListIsWide, className)}>
      {rooms.map((room, i) => (
        <Reveal
          key={room.slug}
          as="li"
          className={cn(
            staggered && columns === 3 && i % 3 === 1 && styles.roomGridItemIsLow,
            staggered && columns === 2 && i % 2 === 1 && styles.roomGridItemIsLower,
          )}
        >
          <RoomCard room={room} locale={locale} labels={labels} arch={arches[i % arches.length]} />
        </Reveal>
      ))}
    </ul>
  );
}
