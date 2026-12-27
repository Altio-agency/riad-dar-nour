import { CtaSection } from '@/components/sections/CtaSection';
import { GallerySection } from '@/components/sections/GallerySection';
import { PageHeader } from '@/components/sections/PageHeader';
import { pages, sections } from '@/data/content';
import { gallery, galleryCategories } from '@/data/gallery';
import { initPage, type LocaleParams } from '@/lib/i18n';
import { lightboxLabels } from '@/lib/labels';
import { routes } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';
import { resolve } from '@/lib/utils';

export const generateMetadata = pageMetadata('gallery');

export default async function GalleryPage({ params }: LocaleParams) {
  const { locale, ui } = await initPage(params);
  const page = resolve(pages.gallery, locale);
  const copy = resolve(sections, locale);

  return (
    <>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        image={page.image}
        arch="round"
        breadcrumbLabel={ui.common.breadcrumb}
        breadcrumbs={[{ label: ui.nav.home, href: routes.home }, { label: ui.nav.gallery }]}
      />

      <GallerySection
        title={copy.gallery.title}
        images={resolve(gallery, locale)}
        categories={galleryCategories}
        filterable
        labels={{ ...ui.gallery, ...lightboxLabels(ui), openPhoto: ui.rooms.openPhoto }}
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
