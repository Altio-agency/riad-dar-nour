import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/sections/PageHeader';
import { Container } from '@/components/ui/Container';
import { getLegalPage, legalNotice, legalPages } from '@/data/legal';
import { initPage } from '@/lib/i18n';
import { routes } from '@/lib/routes';
import { buildMetadata } from '@/lib/seo';
import { isLocale, resolve } from '@/lib/utils';

interface LegalPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return legalPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: LegalPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const data = getLegalPage(slug);
  if (!data || !isLocale(locale)) return {};
  const page = resolve(data, locale);
  return buildMetadata({ locale, path: `/legal/${slug}`, title: page.title, description: page.description });
}

export default async function LegalPageView({ params }: LegalPageProps) {
  const { slug } = await params;
  const { locale, ui } = await initPage(params);
  const data = getLegalPage(slug);
  if (!data) notFound();
  const page = resolve(data, locale);

  return (
    <>
      <PageHeader
        title={page.title}
        intro={page.description}
        breadcrumbs={[{ label: ui.nav.home, href: routes.home }, { label: page.title }]}
        breadcrumbLabel={ui.common.breadcrumb}
      />
      <section className="plaster py-20 md:py-28">
        <Container size="narrow">
          <p role="note" className="rounded-md border border-line bg-surface p-5 text-sm">
            {resolve(legalNotice, locale)}
          </p>
          {page.sections.map((section) => (
            <div key={section.heading} className="mt-12">
              <h2 className="text-display-sm">{section.heading}</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">{section.text}</p>
            </div>
          ))}
        </Container>
      </section>
    </>
  );
}
