import { RoomGrid } from '@/components/rooms/RoomGrid';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { roomCardLabels, type RoomCardLabels } from '@/lib/labels';
import { cn } from '@/lib/utils';
import type { Locale, RoomData } from '@/types';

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
    <section className={cn('plaster plaster-alt py-24 md:py-36', className)}>
      <Container>
        <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionTitle eyebrow={eyebrow} title={title} intro={intro} />
          {cta ? (
            <Button href={cta.href} variant="outline" icon="arrow" className="shrink-0 self-start md:self-auto">
              {cta.label}
            </Button>
          ) : null}
        </div>
        <RoomGrid rooms={rooms} locale={locale} labels={labels} />
      </Container>
    </section>
  );
}
