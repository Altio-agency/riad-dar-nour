import { RoomsExplorer } from '@/components/rooms/RoomsExplorer';
import { BookDirectSection } from '@/components/sections/BookDirectSection';
import { CtaSection } from '@/components/sections/CtaSection';
import { PageHeader } from '@/components/sections/PageHeader';
import { JsonLd } from '@/components/shared/JsonLd';
import { Container } from '@/components/ui/Container';
import { pages, sections } from '@/data/content';
import { getRooms } from '@/server/catalog';
import { initPage, type LocaleParams } from '@/lib/i18n';
import { roomCardLabels } from '@/lib/labels';
import { routes } from '@/lib/routes';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';
import { resolve } from '@/lib/utils';
import styles from './page.module.scss';

export const generateMetadata = pageMetadata('rooms');

export default async function RoomsPage({ params }: LocaleParams) {
  const { locale, ui } = await initPage(params);
  const page = resolve(pages.rooms, locale);
  const copy = resolve(sections, locale);
  const allRooms = resolve(await getRooms(), locale);
  const signature = allRooms.find((r) => r.featured && r.otaPrice);

  return (
    <>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        image={page.image}
        arch="round"
        breadcrumbLabel={ui.common.breadcrumb}
        breadcrumbs={[{ label: ui.nav.home, href: routes.home }, { label: ui.nav.rooms }]}
      />

      <section className={styles.roomsPageSection}>
        <Container>
          <RoomsExplorer
            rooms={allRooms}
            locale={locale}
            cardLabels={roomCardLabels(ui)}
            filterLabels={ui.rooms}
            noResultsLabel={ui.rooms.noResults}
          />
        </Container>
      </section>

      <BookDirectSection
        eyebrow={copy.bookDirect.eyebrow}
        title={copy.bookDirect.title}
        text={copy.bookDirect.text}
        perks={copy.bookDirect.perks}
        comparison={
          signature?.otaPrice
            ? { directPrice: signature.price, otaPrice: signature.otaPrice, caption: signature.name }
            : undefined
        }
        locale={locale}
        labels={ui.booking}
      />

      <CtaSection
        eyebrow={copy.cta.eyebrow}
        title={copy.cta.title}
        text={copy.cta.text}
        image={copy.cta.image}
        ctaLabel={ui.booking.checkAvailability}
        secondary={{ label: ui.nav.contact, href: routes.contact }}
      />

      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: ui.nav.home, path: routes.home },
          { name: ui.nav.rooms, path: routes.rooms },
        ])}
      />
    </>
  );
}
