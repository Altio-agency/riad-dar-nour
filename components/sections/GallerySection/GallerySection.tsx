'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import type { LightboxLabels } from '@/components/ui/Lightbox';
import { LazyLightbox } from '@/components/ui/Lightbox/LazyLightbox';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { radioGroupKeys } from '@/lib/a11y';
import { cn } from '@/lib/utils';
import type { GalleryCategory, GalleryImageData } from '@/types';
import styles from './GallerySection.module.scss';

export interface GalleryLabelsProp extends LightboxLabels {
  all: string;
  filterLabel: string;
  categories: Record<GalleryCategory, string>;
  openPhoto: string;
}

export interface GallerySectionProps {
  eyebrow?: string;
  title?: string;
  intro?: string;
  images?: GalleryImageData[];
  categories?: GalleryCategory[];
  /** Show category filter chips. */
  filterable?: boolean;
  /** Show only the first N images (home page teaser). */
  limit?: number;
  labels?: GalleryLabelsProp;
  cta?: { label: string; href: string };
  className?: string;
}

const defaultLabels: GalleryLabelsProp = {
  all: 'All',
  filterLabel: 'Filter photos',
  categories: { courtyard: 'Courtyard', rooms: 'Rooms', rooftop: 'Rooftop', dining: 'Dining', medina: 'Medina' },
  close: 'Close',
  previous: 'Previous',
  next: 'Next',
  imageCount: '{index} / {total}',
  dialog: 'Photo viewer',
  openPhoto: 'Open photo {index} of {total}',
};

/** Masonry photo wall with category filters, arched hover reveal and a Lightbox. */
export function GallerySection({
  eyebrow,
  title = 'A day at Dar Nour',
  intro,
  images = [],
  categories = [],
  filterable = false,
  limit,
  labels = defaultLabels,
  cta,
  className,
}: GallerySectionProps) {
  const [filter, setFilter] = useState<GalleryCategory | 'all'>('all');
  const [index, setIndex] = useState<number | null>(null);

  const visible = useMemo(() => {
    const list = filter === 'all' ? images : images.filter((img) => img.category === filter);
    return limit ? list.slice(0, limit) : list;
  }, [images, filter, limit]);

  return (
    <section className={cn(styles.gallerySection, className)}>
      <ZelligePattern opacity={0.04} size={64} className={styles.gallerySectionPattern} fade />
      <Container className={styles.gallerySectionInner}>
        <div className={styles.gallerySectionTop}>
          <SectionTitle eyebrow={eyebrow} title={title} intro={intro} />
          {cta ? (
            <Button href={cta.href} variant="outline" icon="arrow" className={styles.gallerySectionTopAction}>
              {cta.label}
            </Button>
          ) : null}
        </div>

        {filterable && categories.length > 0 ? (
          <div
            role="radiogroup"
            onKeyDown={radioGroupKeys}
            aria-label={labels.filterLabel}
            className={styles.gallerySectionFilters}
          >
            {(['all', ...categories] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                role="radio"
                aria-checked={filter === cat}
                tabIndex={filter === cat ? 0 : -1}
                onClick={() => setFilter(cat)}
                className={cn(
                  styles.gallerySectionFilter,
                  filter === cat ? styles.gallerySectionFilterIsActive : styles.gallerySectionFilterIsIdle,
                )}
              >
                {cat === 'all' ? labels.all : labels.categories[cat]}
              </button>
            ))}
          </div>
        ) : null}

        <ul className={styles.gallerySectionList}>
          {visible.map((img, i) => (
            <li key={img.id} className={styles.gallerySectionItem}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={labels.openPhoto
                  .replace('{index}', String(i + 1))
                  .replace('{total}', String(visible.length))}
                className={cn(
                  styles.gallerySectionButton,
                  i % 5 === 0
                    ? styles.gallerySectionButtonIsArch
                    : i % 3 === 0
                      ? styles.gallerySectionButtonIsSquare
                      : styles.gallerySectionButtonIsTall,
                )}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className={styles.gallerySectionPhoto}
                />
                <span className={styles.gallerySectionShade}>
                  <span className={styles.gallerySectionShadeLabel}>
                    <Icon name="expand" size={16} />
                    {labels.categories[img.category]}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Container>

      <LazyLightbox images={visible} index={index} onIndexChange={setIndex} labels={labels} />
    </section>
  );
}
