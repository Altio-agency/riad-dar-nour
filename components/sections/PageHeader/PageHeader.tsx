import Image from 'next/image';
import type { ReactNode } from 'react';
import { ArchFrame } from '@/components/ui/ArchFrame';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import type { ImageView } from '@/types';

export interface Breadcrumb {
  label: string;
  href?: string;
}

export interface PageHeaderProps {
  eyebrow?: string;
  title?: string;
  intro?: string;
  image?: ImageView;
  /** Arch shape framing the image. */
  arch?: 'round' | 'pointed' | 'horseshoe';
  breadcrumbs?: Breadcrumb[];
  /** Accessible name of the breadcrumb navigation. */
  breadcrumbLabel?: string;
  /** Extra content under the intro (badges, a button, price…). */
  children?: ReactNode;
  className?: string;
}

/** Inner-page header: indigo "street" with the title, and the page's image framed in a tall arch. */
export function PageHeader({
  eyebrow,
  title = 'Our rooms',
  intro,
  image,
  arch = 'pointed',
  breadcrumbs,
  breadcrumbLabel = 'Breadcrumb',
  children,
  className,
}: PageHeaderProps) {
  return (
    <section className={cn('relative overflow-hidden bg-indigo pb-16 pt-32 text-sand md:pb-24 md:pt-40', className)}>
      <ZelligePattern opacity={0.07} size={84} className="text-brass" fade />
      <div
        aria-hidden
        className="absolute -bottom-40 start-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-glow/10 blur-3xl rtl:translate-x-1/2"
      />

      <Container className="relative">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className={cn(image ? 'lg:col-span-7' : 'lg:col-span-10')}>
            {breadcrumbs && breadcrumbs.length > 0 ? (
              <nav aria-label={breadcrumbLabel} className="mb-8 text-sm text-sand/70">
                <ol className="flex flex-wrap items-center gap-2">
                  {breadcrumbs.map((crumb, i) => (
                    <li key={crumb.label} className="flex items-center gap-2">
                      {crumb.href ? (
                        <Link href={crumb.href} className="link-underline pb-0.5 hover:text-sand">
                          {crumb.label}
                        </Link>
                      ) : (
                        <span aria-current="page" className="text-sand">
                          {crumb.label}
                        </span>
                      )}
                      {i < breadcrumbs.length - 1 ? (
                        <span aria-hidden className="text-brass">
                          ·
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}
            <Reveal>
              {eyebrow ? (
                <p className="eyebrow mb-5 flex items-center gap-3 text-brass">
                  <span aria-hidden className="h-px w-10 bg-current" />
                  {eyebrow}
                </p>
              ) : null}
              <h1 className="text-display-lg">{title}</h1>
              {intro ? <p className="mt-6 max-w-xl text-lg leading-relaxed text-sand/80 md:text-xl">{intro}</p> : null}
              {children ? <div className="mt-8">{children}</div> : null}
            </Reveal>
          </div>

          {image ? (
            <Reveal delay={0.2} className="lg:col-span-5">
              <ArchFrame variant={arch} aspect="4 / 5" outlined className="mx-auto w-full max-w-sm lg:max-w-none">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover"
                />
              </ArchFrame>
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
