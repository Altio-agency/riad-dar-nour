'use client';

import Image from 'next/image';
import { useState, type ReactNode } from 'react';
import { ArchFrame } from '@/components/ui/ArchFrame';
import { Icon } from '@/components/ui/Icon';
import { Lightbox, type LightboxLabels } from '@/components/ui/Lightbox';
import { cn, format } from '@/lib/utils';
import type { ImageView } from '@/types';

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
      className={cn('group relative block w-full overflow-hidden focus-visible:outline-offset-4', extra)}
    >
      {child}
      <span className="absolute end-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-sand/85 text-indigo opacity-0 backdrop-blur transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
        <Icon name="expand" size={18} />
      </span>
    </button>
  );

  return (
    <div className={cn('grid gap-4 md:grid-cols-12 md:gap-6', className)}>
      <div className="md:col-span-7">
        {trigger(
          0,
          <ArchFrame variant="horseshoe" aspect="4 / 5" outlined>
            <Image
              src={main.src}
              alt={main.alt}
              fill
              priority
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover transition-transform duration-[1.6s] ease-calm group-hover:scale-105"
            />
          </ArchFrame>,
          'overflow-visible',
        )}
      </div>
      <div className="grid grid-cols-2 gap-4 md:col-span-5 md:grid-cols-1 md:content-end md:gap-6">
        {rest.slice(0, 2).map((image, i) =>
          trigger(
            i + 1,
            <div className={cn('relative overflow-hidden rounded-lg', i === 0 ? 'aspect-[4/3]' : 'aspect-[4/3] md:aspect-[16/10]')}>
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 40vw, 50vw"
                className="object-cover transition-transform duration-[1.6s] ease-calm group-hover:scale-105"
              />
            </div>,
          ),
        )}
      </div>
      <Lightbox images={images} index={index} onIndexChange={setIndex} labels={labels} />
    </div>
  );
}
