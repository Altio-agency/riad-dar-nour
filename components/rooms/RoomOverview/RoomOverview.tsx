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
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-heading text-3xl leading-snug text-ink sm:text-4xl">{room.description}</p>
              <p className="mt-8 text-lg leading-relaxed text-ink-soft first-letter:float-start first-letter:me-3 first-letter:font-heading first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-accent-text">
                {room.story}
              </p>
            </Reveal>

            <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-line py-8 sm:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.icon} className="flex items-start gap-3">
                  <dt>
                    <Icon name={fact.icon} className="mt-0.5 text-accent-text" />
                    <span className="sr-only">{fact.label}</span>
                  </dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

            {room.highlights.length > 0 ? (
              <div className="mt-14">
                <h2 className="text-display-sm">{labels.rooms.highlightsTitle}</h2>
                <ul className="mt-6 space-y-4">
                  {room.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-4 text-lg">
                      <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-brass" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <AmenitiesList
              className="mt-14"
              title={labels.rooms.amenitiesTitle}
              amenities={room.amenities}
              labels={labels.amenities}
            />
          </div>

          <aside className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl border border-line bg-surface p-7 lg:sticky lg:top-28">
              <ZelligePattern opacity={0.05} size={60} className="text-brass" fade />
              <div className="relative">
                <p className="text-sm text-ink-soft">{labels.booking.from}</p>
                <p className="mt-1 flex items-baseline gap-2">
                  <Price amount={room.price} locale={locale} className="font-heading text-5xl font-semibold" />
                  <span className="text-ink-soft">{labels.booking.perNight}</span>
                </p>
                <BookButton
                  className="mt-6"
                  size="lg"
                  shape="arch"
                  fullWidth
                  icon="calendar"
                  iconPosition="start"
                  request={{ roomSlug: room.slug }}
                >
                  {labels.rooms.bookRoom}
                </BookButton>
                <p className="mt-4 flex items-center justify-center gap-2 text-center text-sm text-ink-soft">
                  <Icon name="sparkle" size={16} className="text-brass" />
                  {labels.booking.bestRate}
                </p>
                {room.otaPrice ? (
                  <PriceComparison
                    className="mt-7"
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
