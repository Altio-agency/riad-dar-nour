'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef } from 'react';
import { useIsRtl } from '@/lib/hooks';
import { format } from '@/lib/utils';
import type { ImageView } from '@/types';
import { Icon } from '../Icon';
import { Modal } from '../Modal';
import styles from './Lightbox.module.scss';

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
  const touchStart = useRef(0);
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

  const onSwipe = (endX: number) => {
    const distance = endX - touchStart.current;
    if (images.length < 2 || Math.abs(distance) < 60) return;
    go(distance < 0 !== rtl ? 1 : -1);
  };

  return (
    <Modal
      open={open}
      onClose={() => onIndexChange(null)}
      variant="bare"
      title={labels.dialog}
      closeLabel={labels.close}
    >
      <div className={styles.lightbox}>
        <div className={styles.lightboxTop}>
          <span aria-live="polite" className={styles.lightboxCount}>
            {index !== null ? format(labels.imageCount, { index: index + 1, total: images.length }) : null}
          </span>
          <button
            type="button"
            onClick={() => onIndexChange(null)}
            className={styles.lightboxClose}
            aria-label={labels.close}
          >
            <Icon name="close" size={24} />
          </button>
        </div>

        <div className={styles.lightboxStage}>
          {current ? (
            <figure
              key={current.src}
              className={styles.lightboxFigure}
              onTouchStart={(event) => {
                touchStart.current = event.touches[0].clientX;
              }}
              onTouchEnd={(event) => onSwipe(event.changedTouches[0].clientX)}
            >
              <div className={styles.lightboxPicture}>
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  className={styles.lightboxPhoto}
                  draggable={false}
                />
              </div>
              <figcaption className={styles.lightboxCaption}>{current.alt}</figcaption>
            </figure>
          ) : null}

          {images.length > 1 ? (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                className={styles.lightboxPrevious}
                aria-label={labels.previous}
              >
                <Icon name="chevronLeft" size={24} />
              </button>
              <button type="button" onClick={() => go(1)} className={styles.lightboxNext} aria-label={labels.next}>
                <Icon name="chevronRight" size={24} />
              </button>
            </>
          ) : null}
        </div>
      </div>
    </Modal>
  );
}
