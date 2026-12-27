import { CtaSection } from '@/components/sections/CtaSection';
import { DiningSection } from '@/components/sections/DiningSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { GallerySection } from '@/components/sections/GallerySection';
import { PageHeader } from '@/components/sections/PageHeader';
import { siteConfig } from '@/config/site.config';
import { pages, sections } from '@/data/content';
import { faq } from '@/data/faq';
import { gallery } from '@/data/gallery';
import { initPage, type LocaleParams } from '@/lib/i18n';
import { lightboxLabels } from '@/lib/labels';
import { routes } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';
import { resolve } from '@/lib/utils';

export const generateMetadata = pageMetadata('dining');

export default async function DiningPage({ params }: LocaleParams) {
  const { locale, ui } = await initPage(params);
  const page = resolve(pages.dining, locale);
  const copy = resolve(sections, locale);

  return (
    <>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        image={page.image}
        arch="pointed"
        breadcrumbLabel={ui.common.breadcrumb}
        breadcrumbs={[{ label: ui.nav.home, href: routes.home }, { label: ui.nav.dining }]}
      />

      <DiningSection
        eyebrow={copy.dining.eyebrow}
        title={copy.dining.title}
        text={copy.dining.text}
        images={copy.dining.images}
        menuTitle={copy.dining.menuTitle}
        menu={copy.dining.menu}
        hours={copy.dining.hours}
        price={copy.dining.price}
        priceLabel={ui.common.perPerson}
        locale={locale}
        cta={{ label: copy.dining.cta, href: routes.contact }}
      />

      <GallerySection
        eyebrow={copy.gallery.eyebrow}
        title={copy.dining.menuTitle}
        images={resolve(
          gallery.filter((g) => g.category === 'dining' || g.category === 'rooftop'),
          locale,
        )}
        labels={{ ...ui.gallery, ...lightboxLabels(ui), openPhoto: ui.rooms.openPhoto }}
      />

      <FaqSection
        eyebrow={copy.faq.eyebrow}
        title={copy.faq.title}
        items={resolve(
          faq.filter((f) => f.category === 'dining' || f.id === 'book-direct'),
          locale,
        )}
        labels={ui.faq}
        whatsappNumber={siteConfig.contact.whatsapp}
        className="plaster-alt"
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
