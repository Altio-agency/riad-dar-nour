'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { Lightbox, type LightboxLabels } from '@/components/ui/Lightbox';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { radioGroupKeys } from '@/lib/a11y';
import { cn } from '@/lib/utils';
import type { GalleryCategory, GalleryImageData } from '@/types';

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
    <section className={cn('plaster relative py-24 md:py-36', className)}>
      <ZelligePattern opacity={0.04} size={64} className="text-ink" fade />
      <Container className="relative">
        <div className="mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionTitle eyebrow={eyebrow} title={title} intro={intro} />
          {cta ? (
            <Button href={cta.href} variant="outline" icon="arrow" className="shrink-0 self-start md:self-auto">
              {cta.label}
            </Button>
          ) : null}
        </div>

        {filterable && categories.length > 0 ? (
          <div
            role="radiogroup"
            onKeyDown={radioGroupKeys}
            aria-label={labels.filterLabel}
            className="scrollbar-none -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0"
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
                  'shrink-0 rounded-full border min-h-11 px-5 py-2 text-sm transition-colors duration-300',
                  filter === cat ? 'border-ink bg-ink text-canvas' : 'border-line hover:border-ink/50',
                )}
              >
                {cat === 'all' ? labels.all : labels.categories[cat]}
              </button>
            ))}
          </div>
        ) : null}

        <ul className="columns-2 gap-4 md:columns-3 md:gap-6 [&>li]:mb-4 md:[&>li]:mb-6">
          <AnimatePresence initial={false}>
            {visible.map((img, i) => (
              <motion.li
                key={img.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={labels.openPhoto
                    .replace('{index}', String(i + 1))
                    .replace('{total}', String(visible.length))}
                  className={cn(
                    'group relative block w-full overflow-hidden',
                    i % 5 === 0 ? 'aspect-[3/4] rounded-t-[999px]' : i % 3 === 0 ? 'aspect-square' : 'aspect-[4/5]',
                  )}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-[1.6s] ease-calm group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex items-end bg-gradient-to-t from-overlay/70 via-transparent to-transparent p-4 text-start opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="flex items-center gap-2 text-sm text-sand">
                      <Icon name="expand" size={16} />
                      {labels.categories[img.category]}
                    </span>
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </Container>

      <Lightbox images={visible} index={index} onIndexChange={setIndex} labels={labels} />
    </section>
  );
}
