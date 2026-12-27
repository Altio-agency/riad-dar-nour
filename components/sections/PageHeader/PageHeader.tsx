import Image from 'next/image';
import type { ReactNode } from 'react';
import { ArchFrame } from '@/components/ui/ArchFrame';
import { Container } from '@/components/ui/Container';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import type { ImageView } from '@/types';
import styles from './PageHeader.module.scss';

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
    <section className={cn(styles.pageHeader, className)}>
      <ZelligePattern opacity={0.07} size={84} className={styles.pageHeaderPattern} fade />
      <div aria-hidden className={styles.pageHeaderGlow} />

      <Container className={styles.pageHeaderInner}>
        <div className={styles.pageHeaderGrid}>
          <div className={cn(image ? styles.pageHeaderTextIsNarrow : styles.pageHeaderTextIsWide)}>
            {breadcrumbs && breadcrumbs.length > 0 ? (
              <nav aria-label={breadcrumbLabel} className={styles.pageHeaderBreadcrumbs}>
                <ol className={styles.pageHeaderBreadcrumbsList}>
                  {breadcrumbs.map((crumb, i) => (
                    <li key={crumb.label} className={styles.pageHeaderBreadcrumbsItem}>
                      {crumb.href ? (
                        <Link href={crumb.href} className={styles.pageHeaderBreadcrumbsLink}>
                          {crumb.label}
                        </Link>
                      ) : (
                        <span aria-current="page" className={styles.pageHeaderBreadcrumbsCurrent}>
                          {crumb.label}
                        </span>
                      )}
                      {i < breadcrumbs.length - 1 ? (
                        <span aria-hidden className={styles.pageHeaderPattern}>
                          ·
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}
            <div>
              {eyebrow ? (
                <p className={styles.pageHeaderEyebrow}>
                  <span aria-hidden className={styles.pageHeaderEyebrowLine} />
                  {eyebrow}
                </p>
              ) : null}
              <h1 className={styles.pageHeaderTitle}>{title}</h1>
              {intro ? <p className={styles.pageHeaderIntro}>{intro}</p> : null}
              {children ? <div className={styles.pageHeaderExtra}>{children}</div> : null}
            </div>
          </div>

          {image ? (
            <div className={styles.pageHeaderPicture}>
              <ArchFrame variant={arch} aspect="4 / 5" outlined className={styles.pageHeaderArch}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  fetchPriority="high"
                  quality={60}
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className={styles.pageHeaderPhoto}
                />
              </ArchFrame>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
