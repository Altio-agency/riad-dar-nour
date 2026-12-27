import { CtaSection } from '@/components/sections/CtaSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { LocationSection } from '@/components/sections/LocationSection';
import { PageHeader } from '@/components/sections/PageHeader';
import { WalkingDirections } from '@/components/sections/WalkingDirections';
import { siteConfig } from '@/config/site.config';
import { pages, sections } from '@/data/content';
import { faq } from '@/data/faq';
import { initPage, type LocaleParams } from '@/lib/i18n';
import { routes } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';
import { resolve } from '@/lib/utils';

export const generateMetadata = pageMetadata('location');

export default async function LocationPage({ params }: LocaleParams) {
  const { locale, ui } = await initPage(params);
  const page = resolve(pages.location, locale);
  const copy = resolve(sections, locale);
  const { address } = siteConfig.contact;

  return (
    <>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        image={page.image}
        arch="pointed"
        breadcrumbLabel={ui.common.breadcrumb}
        breadcrumbs={[{ label: ui.nav.home, href: routes.home }, { label: ui.nav.location }]}
      />

      <LocationSection
        eyebrow={copy.location.eyebrow}
        title={copy.location.title}
        text={copy.location.text}
        distances={copy.location.distances}
        address={`${address.street}, ${address.city}`}
        map={{
          embedUrl: siteConfig.map.embedUrl,
          directionsUrl: siteConfig.map.directionsUrl,
          labels: { loadMap: ui.directions.loadMap, openMap: ui.directions.openMap },
        }}
      />

      <WalkingDirections
        id="directions"
        eyebrow={copy.directions.eyebrow}
        title={copy.directions.title}
        intro={copy.directions.intro}
        steps={copy.directions.steps}
        labels={ui.directions}
        mapUrl={siteConfig.map.directionsUrl}
        phone={siteConfig.contact.phone}
        samplePhotos={siteConfig.demo}
      />

      <FaqSection
        eyebrow={copy.faq.eyebrow}
        title={copy.faq.title}
        items={resolve(
          faq.filter((f) => f.category === 'arrival'),
          locale,
        )}
        labels={ui.faq}
        whatsappNumber={siteConfig.contact.whatsapp}
      />

      <CtaSection
        eyebrow={copy.cta.eyebrow}
        title={copy.cta.title}
        text={copy.cta.text}
        image={copy.cta.image}
        ctaLabel={ui.booking.checkAvailability}
      />
    </>
  );
}
