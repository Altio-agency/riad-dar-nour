import { CtaSection } from '@/components/sections/CtaSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { PageHeader } from '@/components/sections/PageHeader';
import { JsonLd } from '@/components/shared/JsonLd';
import { siteConfig } from '@/config/site.config';
import { pages, sections } from '@/data/content';
import { faq } from '@/data/faq';
import { initPage, type LocaleParams } from '@/lib/i18n';
import { routes } from '@/lib/routes';
import { faqJsonLd, pageMetadata } from '@/lib/seo';
import { resolve } from '@/lib/utils';

export const generateMetadata = pageMetadata('faq');

export default async function FaqPage({ params }: LocaleParams) {
  const { locale, ui } = await initPage(params);
  const page = resolve(pages.faq, locale);
  const copy = resolve(sections, locale);
  const items = resolve(faq, locale);

  return (
    <>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        breadcrumbLabel={ui.common.breadcrumb}
        breadcrumbs={[{ label: ui.nav.home, href: routes.home }, { label: ui.nav.faq }]}
      />

      <FaqSection
        eyebrow={copy.faq.eyebrow}
        title={copy.faq.title}
        items={items}
        grouped
        labels={ui.faq}
        whatsappNumber={siteConfig.contact.whatsapp}
      />

      <CtaSection
        eyebrow={copy.cta.eyebrow}
        title={copy.cta.title}
        text={copy.cta.text}
        image={copy.cta.image}
        ctaLabel={ui.booking.checkAvailability}
        secondary={{ label: ui.nav.contact, href: routes.contact }}
      />

      <JsonLd data={faqJsonLd(items)} />
    </>
  );
}
