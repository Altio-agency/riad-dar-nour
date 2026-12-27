import { RoomGrid } from '@/components/rooms/RoomGrid';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { roomCardLabels, type RoomCardLabels } from '@/lib/labels';
import { cn } from '@/lib/utils';
import type { Locale, RoomData } from '@/types';
import styles from './RoomsPreview.module.scss';

export interface RoomsPreviewProps {
  eyebrow?: string;
  title?: string;
  intro?: string;
  rooms?: RoomData[];
  locale?: Locale;
  labels?: RoomCardLabels;
  cta?: { label: string; href: string };
  className?: string;
}

/** Featured rooms on the home page, with a staggered editorial grid. */
export function RoomsPreview({
  eyebrow = 'Stay',
  title = 'Rooms that hold the quiet',
  intro,
  rooms = [],
  locale = 'en',
  labels = roomCardLabels(),
  cta,
  className,
}: RoomsPreviewProps) {
  return (
    <section className={cn(styles.roomsPreview, className)}>
      <Container>
        <div className={styles.roomsPreviewTop}>
          <SectionTitle eyebrow={eyebrow} title={title} intro={intro} />
          {cta ? (
            <Button href={cta.href} variant="outline" icon="arrow" className={styles.roomsPreviewTopAction}>
              {cta.label}
            </Button>
          ) : null}
        </div>
        <RoomGrid rooms={rooms} locale={locale} labels={labels} />
      </Container>
    </section>
  );
}
