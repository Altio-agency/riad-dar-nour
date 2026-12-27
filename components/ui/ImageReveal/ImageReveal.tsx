'use client';

import Image from 'next/image';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { ArchFrame, type ArchVariant } from '../ArchFrame';

export interface ImageRevealProps {
  src?: string;
  alt?: string;
  /** next/image `sizes`, tuned to the layout slot. */
  sizes?: string;
  /** CSS aspect-ratio of the frame, e.g. '4 / 5'. */
  aspect?: string;
  /** Frame the image in an arch instead of a rectangle. */
  arch?: ArchVariant;
  outlined?: boolean;
  priority?: boolean;
  /** 'up' unveils from the bottom like a rising blind; 'center' opens from the middle. */
  direction?: 'up' | 'center';
  delay?: number;
  className?: string;
  imageClassName?: string;
}

/**
 * An image that is unveiled with a slow mask and a gentle settle in scale as
 * it enters the viewport.
 */
export function ImageReveal({
  src = 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1600&q=80',
  alt = '',
  sizes = '(min-width: 1024px) 50vw, 100vw',
  aspect = '4 / 5',
  arch,
  outlined,
  priority = false,
  direction = 'up',
  delay = 0,
  className,
  imageClassName,
}: ImageRevealProps) {
  const reduce = useReducedMotion();
  // Observe the unclipped wrapper: a fully clipped element never reports as intersecting.
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });
  const hidden = direction === 'up' ? 'inset(100% 0% 0% 0%)' : 'inset(0% 50% 0% 50%)';

  const image = (
    <motion.div
      className="absolute inset-0"
      initial={reduce ? false : { clipPath: hidden, scale: 1.12 }}
      animate={reduce || inView ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 } : undefined}
      transition={{ duration: 1.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn('object-cover', imageClassName)} />
    </motion.div>
  );

  if (arch) {
    return (
      <div ref={ref} className={className}>
        <ArchFrame variant={arch} aspect={aspect} outlined={outlined}>
          {image}
        </ArchFrame>
      </div>
    );
  }

  return (
    <div ref={ref} className={cn('relative overflow-hidden bg-surface-alt', className)} style={{ aspectRatio: aspect }}>
      {image}
    </div>
  );
}
