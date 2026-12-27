import { BookButton } from '@/components/booking/BookButton';
import { PriceComparison } from '@/components/booking/PriceComparison';
import { AmenitiesList } from '@/components/rooms/AmenitiesList';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { Price } from '@/components/ui/Price';
import { Reveal } from '@/components/ui/Reveal';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { defaultLabels } from '@/lib/labels';
import { format } from '@/lib/utils';
import type { IconName, Locale, RoomData } from '@/types';
import type { AmenityLabels, BookingLabels, RoomLabels } from '@/types/labels';
import styles from './RoomOverview.module.scss';

export interface RoomOverviewProps {
  room: RoomData;
  locale?: Locale;
  labels?: { rooms: RoomLabels; booking: BookingLabels; amenities: AmenityLabels };
  /** Perks shown in the price comparison (book-direct benefits). */
  perks?: string[];
  className?: string;
}

/** Story, key facts, amenities and a sticky price + booking aside for a single room. */
export function RoomOverview({
  room,
  locale = 'en',
  labels = { rooms: defaultLabels.rooms, booking: defaultLabels.booking, amenities: defaultLabels.amenities },
  perks = [],
  className,
}: RoomOverviewProps) {
  const facts: { icon: IconName; label: string; value: string }[] = [
    { icon: 'ruler', label: labels.rooms.details, value: format(labels.rooms.size, { size: room.size }) },
    { icon: 'users', label: labels.rooms.capacity, value: format(labels.rooms.sleeps, { count: room.capacity }) },
    { icon: 'bed', label: labels.rooms.bed, value: labels.rooms.beds[room.bed] },
    { icon: 'eye', label: labels.rooms.view, value: labels.rooms.views[room.view] },
    { icon: 'key', label: labels.rooms.floor, value: room.floor },
  ];

  return (
    <section className={className}>
      <Container>
        <div className={styles.roomOverviewGrid}>
          <div className={styles.roomOverviewText}>
            <Reveal>
              <p className={styles.roomOverviewDescription}>{room.description}</p>
              <p className={styles.roomOverviewStory}>{room.story}</p>
            </Reveal>

            <dl className={styles.roomOverviewFacts}>
              {facts.map((fact) => (
                <div key={fact.icon} className={styles.roomOverviewFact}>
                  <dt>
                    <Icon name={fact.icon} className={styles.roomOverviewFactIcon} />
                    <span className={styles.roomOverviewHiddenLabel}>{fact.label}</span>
                  </dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

            {room.highlights.length > 0 ? (
              <div className={styles.roomOverviewHighlights}>
                <h2 className={styles.roomOverviewHighlightsTitle}>{labels.rooms.highlightsTitle}</h2>
                <ul className={styles.roomOverviewHighlightsList}>
                  {room.highlights.map((h) => (
                    <li key={h} className={styles.roomOverviewHighlightsItem}>
                      <span aria-hidden className={styles.roomOverviewHighlightsMark} />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <AmenitiesList
              className={styles.roomOverviewHighlights}
              title={labels.rooms.amenitiesTitle}
              amenities={room.amenities}
              labels={labels.amenities}
            />
          </div>

          <aside className={styles.roomOverviewAside}>
            <div className={styles.roomOverviewCard}>
              <ZelligePattern opacity={0.05} size={60} className={styles.roomOverviewPattern} fade />
              <div className={styles.roomOverviewCardBody}>
                <p className={styles.roomOverviewCardFrom}>{labels.booking.from}</p>
                <p className={styles.roomOverviewCardRate}>
                  <Price amount={room.price} locale={locale} className={styles.roomOverviewCardPrice} />
                  <span className={styles.roomOverviewCardPerNight}>{labels.booking.perNight}</span>
                </p>
                <BookButton
                  className={styles.roomOverviewCardAction}
                  size="lg"
                  shape="arch"
                  fullWidth
                  icon="calendar"
                  iconPosition="start"
                  request={{ roomSlug: room.slug }}
                >
                  {labels.rooms.bookRoom}
                </BookButton>
                <p className={styles.roomOverviewCardNote}>
                  <Icon name="sparkle" size={16} className={styles.roomOverviewPattern} />
                  {labels.booking.bestRate}
                </p>
                {room.otaPrice ? (
                  <PriceComparison
                    className={styles.roomOverviewCardComparison}
                    directPrice={room.price}
                    otaPrice={room.otaPrice}
                    perks={perks}
                    locale={locale}
                    labels={labels.booking}
                  />
                ) : null}
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
