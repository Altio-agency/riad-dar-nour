import { RoomCard } from '@/components/rooms/RoomCard';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { roomCardLabels, type RoomCardLabels } from '@/lib/labels';
import type { Locale, RoomData } from '@/types';

export interface SimilarRoomsProps {
  rooms?: RoomData[];
  title?: string;
  eyebrow?: string;
  locale?: Locale;
  labels?: RoomCardLabels;
  className?: string;
}

/** A row of other rooms at the end of a room page. */
export function SimilarRooms({
  rooms = [],
  title = 'You may also love',
  eyebrow,
  locale = 'en',
  labels = roomCardLabels(),
  className,
}: SimilarRoomsProps) {
  if (rooms.length === 0) return null;
  return (
    <section className={className} aria-labelledby="similar-rooms-title">
      <Container>
        <SectionTitle id="similar-rooms-title" eyebrow={eyebrow} title={title} size="md" />
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room, i) => (
            <Reveal key={room.slug} as="li" delay={i * 0.1}>
              <RoomCard
                room={room}
                locale={locale}
                labels={labels}
                variant="compact"
                arch={i === 1 ? 'pointed' : 'round'}
              />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
