import { AvailabilityForm } from '@/components/booking/AvailabilityForm';
import { ContactSection } from '@/components/sections/ContactSection';
import { LocationSection } from '@/components/sections/LocationSection';
import { PageHeader } from '@/components/sections/PageHeader';
import { enquiryEndpoint } from '@/lib/enquiry-endpoint';
import { getRooms } from '@/server/catalog';
import { siteConfig } from '@/config/site.config';
import { pages, sections } from '@/data/content';
import { initPage, type LocaleParams } from '@/lib/i18n';
import { routes } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';
import { resolve } from '@/lib/utils';

export const generateMetadata = pageMetadata('contact');

export default async function ContactPage({ params }: LocaleParams) {
  const { locale, ui } = await initPage(params);
  const page = resolve(pages.contact, locale);
  const copy = resolve(sections, locale);
  const { contact, booking } = siteConfig;
  const rooms = await getRooms();

  return (
    <>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        image={page.image}
        arch="horseshoe"
        breadcrumbLabel={ui.common.breadcrumb}
        breadcrumbs={[{ label: ui.nav.home, href: routes.home }, { label: ui.nav.contact }]}
      />

      <ContactSection
        id="enquire"
        eyebrow={copy.contact.eyebrow}
        title={copy.contact.title}
        intro={copy.contact.intro}
        contact={{
          addressLines: [
            contact.address.street,
            `${contact.address.postalCode} ${contact.address.city}`,
            contact.address.countryName,
          ],
          phone: contact.phone,
          email: contact.email,
          whatsapp: contact.whatsapp,
          mapUrl: siteConfig.map.directionsUrl,
        }}
        social={[...siteConfig.social]}
        labels={ui.contact}
        form={
          <AvailabilityForm
            locale={locale}
            labels={ui.booking}
            rooms={rooms.map((r) => ({ value: r.slug, label: resolve(r.name, locale), capacity: r.capacity }))}
            propertyName={siteConfig.name}
            email={contact.email}
            whatsappNumber={contact.whatsapp}
            demo={siteConfig.demo}
            endpoint={enquiryEndpoint()}
            maxAdults={booking.maxAdults}
            maxChildren={booking.maxChildren}
            minNights={booking.minNights}
          />
        }
      />

      <LocationSection
        eyebrow={copy.location.eyebrow}
        title={copy.location.title}
        text={copy.location.text}
        distances={copy.location.distances.slice(0, 3)}
        address={`${contact.address.street}, ${contact.address.city}`}
        map={{
          embedUrl: siteConfig.map.embedUrl,
          directionsUrl: siteConfig.map.directionsUrl,
          labels: { loadMap: ui.directions.loadMap, openMap: ui.directions.openMap },
        }}
        cta={{ label: copy.location.cta, href: `${routes.location}#directions` }}
      />
    </>
  );
}
