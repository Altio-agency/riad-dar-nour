import { BookDirectSection } from '@/components/sections/BookDirectSection';
import { OffersSection } from '@/components/sections/OffersSection';
import { PageHeader } from '@/components/sections/PageHeader';
import { JsonLd } from '@/components/shared/JsonLd';
import { pages, sections } from '@/data/content';
import { getOffers, getRooms } from '@/server/catalog';
import { initPage, type LocaleParams } from '@/lib/i18n';
import { routes } from '@/lib/routes';
import { offersJsonLd, pageMetadata } from '@/lib/seo';
import { resolve } from '@/lib/utils';

export const generateMetadata = pageMetadata('offers');

export default async function OffersPage({ params }: LocaleParams) {
  const { locale, ui } = await initPage(params);
  const page = resolve(pages.offers, locale);
  const copy = resolve(sections, locale);
  const [offers, rooms] = await Promise.all([getOffers(), getRooms()]);
  const allOffers = resolve(offers, locale);
  const signature = resolve(rooms.find((r) => r.featured && r.otaPrice) ?? rooms[0], locale);

  return (
    <>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        image={page.image}
        arch="round"
        breadcrumbLabel={ui.common.breadcrumb}
        breadcrumbs={[{ label: ui.nav.home, href: routes.home }, { label: ui.nav.offers }]}
      />

      <OffersSection
        eyebrow={copy.offers.eyebrow}
        title={copy.offers.title}
        intro={copy.offers.intro}
        offers={allOffers}
        locale={locale}
        labels={{ ...ui.offers, from: ui.booking.from }}
        layout="list"
      />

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
        tone="alt"
      />

      <JsonLd data={offersJsonLd(allOffers, locale)} />
    </>
  );
}
