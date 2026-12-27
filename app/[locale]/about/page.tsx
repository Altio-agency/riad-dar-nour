import { CtaSection } from '@/components/sections/CtaSection';
import { PageHeader } from '@/components/sections/PageHeader';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { StorySection } from '@/components/sections/StorySection';
import { pages, restoration, sections, story } from '@/data/content';
import { reviews, reviewsAreSamples, reviewSources } from '@/data/reviews';
import { initPage, type LocaleParams } from '@/lib/i18n';
import { routes } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';
import { resolve } from '@/lib/utils';

export const generateMetadata = pageMetadata('about');

export default async function AboutPage({ params }: LocaleParams) {
  const { locale, ui } = await initPage(params);
  const page = resolve(pages.about, locale);
  const storyCopy = resolve(story, locale);
  const restorationCopy = resolve(restoration, locale);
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
        breadcrumbs={[{ label: ui.nav.home, href: routes.home }, { label: ui.nav.about }]}
      />

      <StorySection
        eyebrow={storyCopy.eyebrow}
        title={storyCopy.title}
        paragraphs={storyCopy.paragraphs}
        signature={storyCopy.signature}
        stats={storyCopy.stats}
        images={storyCopy.images}
      />

      <StorySection
        eyebrow={restorationCopy.eyebrow}
        title={restorationCopy.title}
        paragraphs={restorationCopy.paragraphs}
        stats={restorationCopy.stats}
        images={restorationCopy.images}
        cta={{ label: restorationCopy.cta, href: routes.rooms }}
        reverse
        tone="alt"
      />

      <ReviewsSection
        eyebrow={copy.reviews.eyebrow}
        title={copy.reviews.title}
        sources={reviewSources}
        reviews={reviews}
        locale={locale}
        labels={ui.reviews}
        sample={reviewsAreSamples}
      />

      <CtaSection
        eyebrow={copy.cta.eyebrow}
        title={copy.cta.title}
        text={copy.cta.text}
        image={copy.cta.image}
        ctaLabel={ui.booking.checkAvailability}
        secondary={{ label: ui.nav.rooms, href: routes.rooms }}
      />
    </>
  );
}
