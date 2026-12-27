import { CtaSection } from '@/components/sections/CtaSection';
import { ExperiencesSection } from '@/components/sections/ExperiencesSection';
import { PageHeader } from '@/components/sections/PageHeader';
import { pages, sections } from '@/data/content';
import { experiences } from '@/data/experiences';
import { initPage, type LocaleParams } from '@/lib/i18n';
import { routes } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';
import { resolve } from '@/lib/utils';

export const generateMetadata = pageMetadata('experiences');

export default async function ExperiencesPage({ params }: LocaleParams) {
  const { locale, ui } = await initPage(params);
  const page = resolve(pages.experiences, locale);
  const copy = resolve(sections, locale);

  return (
    <>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        image={page.image}
        arch="horseshoe"
        breadcrumbLabel={ui.common.breadcrumb}
        breadcrumbs={[{ label: ui.nav.home, href: routes.home }, { label: ui.nav.experiences }]}
      />

      <ExperiencesSection
        eyebrow={copy.experiences.eyebrow}
        title={copy.experiences.title}
        intro={copy.experiences.intro}
        experiences={resolve(experiences, locale)}
        locale={locale}
        labels={ui.common}
        layout="grid"
      />

      <CtaSection
        eyebrow={copy.cta.eyebrow}
        title={copy.cta.title}
        text={copy.cta.text}
        image={copy.cta.image}
        ctaLabel={ui.booking.checkAvailability}
        secondary={{ label: ui.nav.contact, href: routes.contact }}
      />
    </>
  );
}
