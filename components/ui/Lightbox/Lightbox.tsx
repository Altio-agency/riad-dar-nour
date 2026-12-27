'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'framer-motion';
import { useCallback, useEffect } from 'react';
import { useIsRtl } from '@/lib/hooks';
import { format } from '@/lib/utils';
import type { ImageView } from '@/types';
import { Icon } from '../Icon';
import { Modal } from '../Modal';

export interface LightboxLabels {
  close: string;
  previous: string;
  next: string;
  imageCount: string;
  dialog: string;
}

export interface LightboxProps {
  images: ImageView[];
  /** Index of the open image, or null when closed. */
  index: number | null;
  onIndexChange: (index: number | null) => void;
  labels?: LightboxLabels;
}

const defaultLabels: LightboxLabels = {
  close: 'Close',
  previous: 'Previous',
  next: 'Next',
  imageCount: '{index} / {total}',
  dialog: 'Photo viewer',
};

/** Full-screen photo viewer with keyboard, swipe and RTL-aware navigation. */
export function Lightbox({ images, index, onIndexChange, labels = defaultLabels }: LightboxProps) {
  const rtl = useIsRtl();
  const reduce = useReducedMotion();
  const open = index !== null && images.length > 0;
  const current = open ? images[index] : null;

  const go = useCallback(
    (step: number) => {
      if (index === null) return;
      onIndexChange((index + step + images.length) % images.length);
    },
    [index, images.length, onIndexChange],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') go(rtl ? -1 : 1);
      if (event.key === 'ArrowLeft') go(rtl ? 1 : -1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, go, rtl]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) < 60) return;
    const forward = info.offset.x < 0;
    go(forward !== rtl ? 1 : -1);
  };

  return (
    <Modal
      open={open}
      onClose={() => onIndexChange(null)}
      variant="bare"
      title={labels.dialog}
      closeLabel={labels.close}
    >
      <div className="relative flex h-full w-full flex-col">
        <div className="flex items-center justify-between px-4 py-3 text-sm text-sand/80 sm:px-6">
          <span aria-live="polite" className="tabular-nums">
            {index !== null ? format(labels.imageCount, { index: index + 1, total: images.length }) : null}
          </span>
          <button
            type="button"
            onClick={() => onIndexChange(null)}
            className="grid h-11 w-11 place-items-center rounded-full text-sand transition-colors hover:bg-sand/10"
            aria-label={labels.close}
          >
            <Icon name="close" size={24} />
          </button>
        </div>

        <div className="relative flex-1">
          <AnimatePresence mode="wait" initial={false}>
            {current ? (
              <motion.figure
                key={current.src}
                className="absolute inset-0 flex flex-col items-center justify-center px-4 pb-6 sm:px-20"
                initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                drag={images.length > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={onDragEnd}
              >
                <div className="relative h-full w-full">
                  <Image
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="100vw"
                    className="object-contain"
                    draggable={false}
                  />
                </div>
                <figcaption className="mt-4 max-w-2xl text-center text-sm text-sand/75">{current.alt}</figcaption>
              </motion.figure>
            ) : null}
          </AnimatePresence>

          {images.length > 1 ? (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                className="absolute start-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-sand/10 text-sand backdrop-blur transition-colors hover:bg-sand/20 sm:start-6"
                aria-label={labels.previous}
              >
                <Icon name="chevronLeft" size={24} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="absolute end-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-sand/10 text-sand backdrop-blur transition-colors hover:bg-sand/20 sm:end-6"
                aria-label={labels.next}
              >
                <Icon name="chevronRight" size={24} />
              </button>
            </>
          ) : null}
        </div>
      </div>
    </Modal>
  );
}
