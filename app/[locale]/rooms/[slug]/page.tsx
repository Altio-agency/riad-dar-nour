import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { RoomGallery } from '@/components/rooms/RoomGallery';
import { RoomOverview } from '@/components/rooms/RoomOverview';
import { SimilarRooms } from '@/components/rooms/SimilarRooms';
import { CtaSection } from '@/components/sections/CtaSection';
import { PageHeader } from '@/components/sections/PageHeader';
import { JsonLd } from '@/components/shared/JsonLd';
import { Container } from '@/components/ui/Container';
import { sections } from '@/data/content';
import { rooms as allRooms } from '@/data/rooms';
import { getRooms } from '@/server/catalog';
import { initPage } from '@/lib/i18n';
import { lightboxLabels, roomCardLabels } from '@/lib/labels';
import { routes } from '@/lib/routes';
import { breadcrumbJsonLd, buildMetadata, hotelRoomJsonLd } from '@/lib/seo';
import { clip, isLocale, resolve } from '@/lib/utils';
import styles from './page.module.scss';

interface RoomPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return allRooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: RoomPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const data = (await getRooms()).find((item) => item.slug === slug);
  if (!data || !isLocale(locale)) return {};
  const room = resolve(data, locale);
  return buildMetadata({
    locale,
    path: `${routes.rooms}/${room.slug}`,
    title: room.name,
    description: clip(`${room.tagline}. ${room.description}`),
    image: room.images[0],
  });
}

export default async function RoomPage({ params }: RoomPageProps) {
  const { slug } = await params;
  const { locale, ui } = await initPage(params);
  const rooms = await getRooms();
  const data = rooms.find((item) => item.slug === slug);
  if (!data) notFound();

  const room = resolve(data, locale);
  const copy = resolve(sections, locale);
  const similar = resolve(
    rooms
      .filter((r) => r.slug !== slug)
      .sort((a, b) => Math.abs(a.price - data.price) - Math.abs(b.price - data.price))
      .slice(0, 3),
    locale,
  );

  return (
    <>
      <PageHeader
        eyebrow={ui.rooms.views[room.view]}
        title={room.name}
        intro={room.tagline}
        breadcrumbLabel={ui.common.breadcrumb}
        breadcrumbs={[
          { label: ui.nav.home, href: routes.home },
          { label: ui.nav.rooms, href: routes.rooms },
          { label: room.name },
        ]}
      />

      <section className={styles.slugPageSection}>
        <Container>
          <RoomGallery images={room.images} labels={{ ...lightboxLabels(ui), openPhoto: ui.rooms.openPhoto }} />
        </Container>
      </section>

      <RoomOverview
        className={styles.slugPageBox}
        room={room}
        locale={locale}
        labels={{ rooms: ui.rooms, booking: ui.booking, amenities: ui.amenities }}
        perks={copy.bookDirect.perks.map((p) => p.title)}
      />

      <SimilarRooms
        className={styles.slugPageBox2}
        rooms={similar}
        title={ui.rooms.similarTitle}
        locale={locale}
        labels={roomCardLabels(ui)}
      />

      <CtaSection
        eyebrow={copy.cta.eyebrow}
        title={copy.cta.title}
        text={copy.cta.text}
        image={room.images[1] ?? copy.cta.image}
        ctaLabel={ui.rooms.bookRoom}
        secondary={{ label: ui.rooms.allRooms, href: routes.rooms }}
      />

      <JsonLd
        data={[
          ...hotelRoomJsonLd(room, locale),
          breadcrumbJsonLd(locale, [
            { name: ui.nav.home, path: routes.home },
            { name: ui.nav.rooms, path: routes.rooms },
            { name: room.name, path: `${routes.rooms}/${room.slug}` },
          ]),
        ]}
      />
    </>
  );
}
