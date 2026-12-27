import Image from 'next/image';
import { cn } from '@/lib/utils';
import { ArchFrame, type ArchVariant } from '../ArchFrame';
import styles from './ImageReveal.module.scss';

export interface ImageRevealProps {
  src: string;
  alt?: string;
  /** next/image `sizes`, tuned to the layout slot. */
  sizes?: string;
  /** CSS aspect-ratio of the frame, e.g. '4 / 5'. */
  aspect?: string;
  /** Frame the image in an arch instead of a rectangle. */
  arch?: ArchVariant;
  outlined?: boolean;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}

/**
 * An image that is unveiled with a slow mask as it scrolls into view (CSS only).
 */
export function ImageReveal({
  src,
  alt = '',
  sizes = '(min-width: 1024px) 50vw, 100vw',
  aspect = '4 / 5',
  arch,
  outlined,
  priority = false,
  className,
  imageClassName,
}: ImageRevealProps) {
  const image = (
    <div className={styles.imageRevealMask}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? 'high' : undefined}
        className={cn(styles.imageRevealPhoto, imageClassName)}
      />
    </div>
  );

  if (arch) {
    return (
      <div className={className}>
        <ArchFrame variant={arch} aspect={aspect} outlined={outlined}>
          {image}
        </ArchFrame>
      </div>
    );
  }

  return (
    <div className={cn(styles.imageRevealFrame, className)} style={{ aspectRatio: aspect }}>
      {image}
    </div>
  );
}
