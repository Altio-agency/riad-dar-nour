'use client';

import Image from 'next/image';
import { useState, type ReactNode } from 'react';
import { ArchFrame } from '@/components/ui/ArchFrame';
import { Icon } from '@/components/ui/Icon';
import type { LightboxLabels } from '@/components/ui/Lightbox';
import { LazyLightbox } from '@/components/ui/Lightbox/LazyLightbox';
import { cn, format } from '@/lib/utils';
import type { ImageView } from '@/types';
import styles from './RoomGallery.module.scss';

export interface RoomGalleryProps {
  images?: ImageView[];
  labels?: LightboxLabels & { openPhoto: string };
  className?: string;
}

const defaultLabels = {
  close: 'Close',
  previous: 'Previous',
  next: 'Next',
  imageCount: '{index} / {total}',
  dialog: 'Photo viewer',
  openPhoto: 'Open photo {index} of {total}',
};

/** Asymmetric room photo composition — a tall arch beside two stacked frames — opening a Lightbox. */
export function RoomGallery({ images = [], labels = defaultLabels, className }: RoomGalleryProps) {
  const [index, setIndex] = useState<number | null>(null);
  const [main, ...rest] = images;
  if (!main) return null;

  const trigger = (i: number, child: ReactNode, extra?: string) => (
    <button
      key={i}
      type="button"
      onClick={() => setIndex(i)}
      aria-label={format(labels.openPhoto, { index: i + 1, total: images.length })}
      className={cn(styles.roomGalleryButton, extra)}
    >
      {child}
      <span className={styles.roomGalleryExpand}>
        <Icon name="expand" size={18} />
      </span>
    </button>
  );

  return (
    <div className={cn(styles.roomGallery, className)}>
      <div className={styles.roomGalleryMain}>
        {trigger(
          0,
          <ArchFrame variant="horseshoe" aspect="4 / 5" outlined>
            <Image
              src={main.src}
              alt={main.alt}
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 768px) 58vw, 100vw"
              className={styles.roomGalleryPhoto}
            />
          </ArchFrame>,
          styles.roomGalleryButtonIsOpen,
        )}
      </div>
      <div className={styles.roomGallerySide}>
        {rest.slice(0, 2).map((image, i) =>
          trigger(
            i + 1,
            <div
              className={cn(
                styles.roomGalleryFrame,
                i === 0 ? styles.roomGalleryFrameIsFirst : styles.roomGalleryFrameIsSecond,
              )}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 40vw, 50vw"
                className={styles.roomGalleryPhoto}
              />
            </div>,
          ),
        )}
      </div>
      <LazyLightbox images={images} index={index} onIndexChange={setIndex} labels={labels} />
    </div>
  );
}
