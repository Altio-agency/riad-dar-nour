import Image from 'next/image';
import type { ReactNode } from 'react';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { cn } from '@/lib/utils';
import type { ImageView } from '@/types';
import styles from './HeroSection.module.scss';

export interface HeroSectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  image: ImageView;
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
 * the screen. CSS only: with reduced motion, or in browsers without scroll
 * animations, it is a still, full-screen photo.
 */
export function HeroSection({
  eyebrow = 'A riad in the Marrakech medina',
  title = 'From the noise of the souk, into light',
  subtitle = 'Six rooms around a courtyard of orange trees.',
  image,
  video,
  scrollHint = 'Step inside',
  booking,
  className,
}: HeroSectionProps) {
  const media = video ? (
    <video
      className={styles.heroSectionVideo}
      src={video}
      poster={image.src}
      autoPlay
      muted
      loop
      playsInline
      aria-hidden
    />
  ) : (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      priority
      fetchPriority="high"
      quality={60}
      sizes="100vw"
      className={styles.heroSectionPhoto}
    />
  );

  return (
    <section aria-label={title} className={cn(styles.heroSection, className)}>
      <div className={styles.heroSectionStage}>
        {/* The quiet street outside the door */}
        <div className={styles.heroSectionStreet}>
          <ZelligePattern opacity={0.07} size={84} />
          <div className={styles.heroSectionStreetGlow} />
        </div>

        {/* The courtyard, seen through the arch */}
        <div className={styles.heroSectionArch}>
          <div className={styles.heroSectionZoom}>{media}</div>
          <div className={styles.heroSectionShade} />
        </div>

        <div className={styles.heroSectionText}>
          <p className={styles.heroSectionEyebrow}>
            <span aria-hidden className={styles.heroSectionEyebrowLine} />
            {eyebrow}
          </p>
          <h1 className={styles.heroSectionTitle}>{title}</h1>
          <p className={styles.heroSectionSubtitle}>{subtitle}</p>
        </div>

        {booking ? <div className={styles.heroSectionBooking}>{booking}</div> : null}

        <div aria-hidden className={styles.heroSectionHint}>
          <span className={styles.heroSectionHintText}>{scrollHint}</span>
          <span className={styles.heroSectionHintTrack}>
            <span className={styles.heroSectionHintLine} />
          </span>
        </div>
      </div>
    </section>
  );
}
