import Image from 'next/image';
import { ArchFrame } from '@/components/ui/ArchFrame';
import { Icon } from '@/components/ui/Icon';
import { Price } from '@/components/ui/Price';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { Link } from '@/i18n/navigation';
import type { RoomCardLabels } from '@/lib/labels';
import { cn, format } from '@/lib/utils';
import type { Locale, RoomData } from '@/types';
import styles from './RoomCard.module.scss';

export interface RoomCardProps {
  room: RoomData;
  locale?: Locale;
  labels: RoomCardLabels;
  /** 'feature' is taller with the tagline; 'compact' suits SimilarRooms. */
  variant?: 'default' | 'feature' | 'compact';
  /** Arch shape of the photo. */
  arch?: 'round' | 'pointed' | 'horseshoe';
  priority?: boolean;
  className?: string;
}

export function RoomCard({
  room,
  locale = 'en',
  labels,
  variant = 'default',
  arch = 'round',
  priority = false,
  className,
}: RoomCardProps) {
  const image = room.images[0];
  const href = `/rooms/${room.slug}`;

  return (
    <article className={cn(styles.roomCard, className)}>
      <Link href={href} className={styles.roomCardLink}>
        <span className={styles.roomCardHiddenName}>{room.name}</span>
        <ArchFrame variant={arch} aspect={variant === 'feature' ? '3 / 4' : variant === 'compact' ? '4 / 5' : '4 / 5'}>
          {image ? (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={priority}
              fetchPriority={priority ? 'high' : undefined}
              sizes={
                variant === 'compact'
                  ? '(min-width: 1024px) 25vw, 50vw'
                  : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
              }
              className={styles.roomCardPhoto}
            />
          ) : null}
          <div className={styles.roomCardShade} />
          <div className={styles.roomCardPattern}>
            <ZelligePattern opacity={0.08} size={56} />
          </div>
          <span className={styles.roomCardView}>{labels.views[room.view as keyof typeof labels.views]}</span>
        </ArchFrame>
      </Link>

      <div
        className={cn(
          styles.roomCardBody,
          variant === 'compact' ? styles.roomCardBodyIsCompact : styles.roomCardBodyIsRegular,
        )}
      >
        <div className={styles.roomCardTop}>
          <h3
            className={cn(
              styles.roomCardTitle,
              variant === 'compact' ? styles.roomCardTitleIsCompact : styles.roomCardTitleIsRegular,
            )}
          >
            <Link href={href} className={styles.roomCardNameLink}>
              {room.name}
            </Link>
          </h3>
          <p className={styles.roomCardRate}>
            <span className={styles.roomCardFrom}>{labels.from}</span>
            <Price amount={room.price} locale={locale} className={styles.roomCardPrice} />
          </p>
        </div>
        {variant !== 'compact' ? <p className={styles.roomCardTagline}>{room.tagline}</p> : null}
        <ul className={styles.roomCardFacts}>
          <li className={styles.roomCardFact}>
            <Icon name="users" size={16} />
            {format(labels.sleeps, { count: room.capacity })}
          </li>
          <li className={styles.roomCardFact}>
            <Icon name="ruler" size={16} />
            {format(labels.size, { size: room.size })}
          </li>
          {variant !== 'compact' ? (
            <li className={styles.roomCardFact}>
              <Icon name="bed" size={16} />
              {labels.beds[room.bed as keyof typeof labels.beds]}
            </li>
          ) : null}
        </ul>
        {variant !== 'compact' ? (
          <Link href={href} className={styles.roomCardMore} tabIndex={-1} aria-hidden>
            <span className={styles.roomCardNameLink}>{labels.viewRoom}</span>
            <Icon name="arrow" size={16} className={styles.roomCardIcon} />
          </Link>
        ) : null}
      </div>
    </article>
  );
}
