'use client';

import Image from 'next/image';
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { useMediaQuery } from '@/lib/hooks';
import { cn } from '@/lib/utils';
import type { ImageView } from '@/types';

export interface HeroSectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  image?: ImageView;
  /** Optional muted, looping MP4 shown instead of the image (the image becomes its poster). */
  video?: string;
  scrollHint?: string;
  /** Booking UI floating at the bottom (e.g. <BookingBar /> and a mobile button). */
  booking?: ReactNode;
  className?: string;
}

/**
 * "From the street into light": the courtyard is first glimpsed through an
 * arched doorway; as the guest scrolls, the arch widens until the image fills
 * the screen. Under reduced motion it renders as a still, full-bleed hero.
 */
export function HeroSection({
  eyebrow = 'A riad in the Marrakech medina',
  title = 'From the noise of the souk, into light',
  subtitle = 'Six rooms around a courtyard of orange trees.',
  image = {
    src: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=2400&q=80',
    alt: 'Zellige fountain beneath carved plaster arches',
    width: 2400,
    height: 1600,
  },
  video,
  scrollHint = 'Step inside',
  booking,
  className,
}: HeroSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const wide = useMediaQuery('(min-width: 768px)', true);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const side0 = wide ? 24 : 7;
  const top = useTransform(scrollYProgress, [0, 0.75], [13, 0]);
  const side = useTransform(scrollYProgress, [0, 0.75], [side0, 0]);
  const radius = useTransform(scrollYProgress, [0, 0.75], [50 - side0, 0]);
  const clipPath = useMotionTemplate`inset(${top}% ${side}% 0% ${side}% round ${radius}vw ${radius}vw 0px 0px)`;
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  const textY = useTransform(scrollYProgress, [0, 0.6], ['0%', '-18%']);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  const media = video ? (
    <video
      className="absolute inset-0 h-full w-full object-cover"
      src={video}
      poster={image.src}
      autoPlay={!reduce}
      muted
      loop
      playsInline
      aria-hidden
    />
  ) : (
    <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover" />
  );

  return (
    <section
      ref={ref}
      data-hero
      aria-label={title}
      className={cn('relative bg-indigo', reduce ? 'h-svh' : 'h-[175svh]', className)}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* The quiet street outside the door */}
        <div className="absolute inset-0 text-brass">
          <ZelligePattern opacity={0.07} size={84} />
          <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_100%,rgb(var(--color-glow)/0.18),transparent_70%)]" />
        </div>

        {/* The courtyard, seen through the arch */}
        <motion.div className="absolute inset-0" style={reduce ? undefined : { clipPath }}>
          <motion.div className="absolute inset-0" style={reduce ? undefined : { scale }}>
            {media}
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-overlay/85 via-overlay/25 to-overlay/30" />
        </motion.div>

        <motion.div
          style={reduce ? undefined : { y: textY }}
          className="relative z-10 mx-auto flex h-full max-w-[110rem] flex-col justify-end px-5 pb-28 text-sand [text-shadow:0_2px_30px_rgb(0_0_0/0.35)] sm:px-8 md:pb-44 lg:px-12"
        >
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="eyebrow mb-5 flex items-center gap-3 text-brass"
          >
            <span aria-hidden className="h-px w-10 bg-current" />
            {eyebrow}
          </motion.p>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl text-display-xl"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.9 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-sand/85 md:text-xl"
          >
            {subtitle}
          </motion.p>
        </motion.div>

        {booking ? (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 bottom-6 z-20 mx-auto max-w-5xl px-5 sm:px-8 md:bottom-10"
          >
            {booking}
          </motion.div>
        ) : null}

        {!reduce ? (
          <motion.div
            style={{ opacity: hintOpacity }}
            aria-hidden
            className="pointer-events-none absolute end-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 text-xs uppercase tracking-[0.3em] text-sand/70 lg:flex"
          >
            <span className="[writing-mode:vertical-rl]">{scrollHint}</span>
            <span className="relative h-16 w-px overflow-hidden bg-sand/20">
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-brass"
                animate={{ y: ['-100%', '200%'] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
